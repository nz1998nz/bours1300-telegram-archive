
(function () {
  'use strict';

  function normalize(value) {
    return String(value || '')
      .normalize('NFC')
      .replace(/[يى]/g, 'ی')
      .replace(/ك/g, 'ک')
      .replace(/[ۀة]/g, 'ه')
      .replace(/ـ/g, '')
      .replace(/[\u064B-\u065F\u0670]/g, '')
      .replace(/[\u200c\u200d]/g, ' ')
      .replace(/\s+/g, ' ')
      .toLowerCase()
      .trim();
  }

  function startSearch() {
    var input = document.getElementById('site-search');
    var results = document.getElementById('search-results');

    if (!input) {
      console.error('Search: search input not found.');
      return;
    }

    if (!results) {
      results = document.createElement('ul');
      results.id = 'search-results';
      results.className = 'search-results';
      input.parentNode.appendChild(results);
    }

    function clearResults() {
      results.replaceChildren();
      results.hidden = true;
    }

    function showMessage(message) {
      results.replaceChildren();
      var li = document.createElement('li');
      li.textContent = message;
      results.appendChild(li);
      results.hidden = false;
    }

    function addResult(url, title, preview) {
      var li = document.createElement('li');
      var link = document.createElement('a');

      link.href = url || '#';
      link.textContent = title || preview || 'مشاهده مطلب';

      li.appendChild(link);

      if (preview && preview !== title) {
        var p = document.createElement('p');
        p.textContent = preview;
        li.appendChild(p);
      }

      results.appendChild(li);
    }

    function getFuseDocuments(index) {
      if (Array.isArray(index)) return index;

      if (index && Array.isArray(index.documents)) {
        return index.documents;
      }

      return null;
    }

    function getElasticDocuments(index) {
      if (!window.elasticlunr || !index) return [];

      try {
        var loaded = window.elasticlunr.Index.load(index);
        var store = loaded.documentStore;
        var docs = store && store.docs ? store.docs : {};

        return Object.keys(docs).map(function (ref) {
          var doc = docs[ref] || {};

          try {
            if (store.getDoc) {
              doc = store.getDoc(ref) || doc;
            }
          } catch (e) {}

          return {
            url: doc.url || doc.permalink || ref,
            title: doc.title || '',
            body: doc.body || '',
            description: doc.description || '',
            _ref: ref
          };
        });
      } catch (error) {
        console.error('Elasticlunr loading error:', error);
        return [];
      }
    }

    var index = window.searchIndex;

    if (!index) {
      showMessage('شاخص جست‌وجو بارگذاری نشده است. صفحه را دوباره بارگذاری کن.');
      return;
    }

    var documents = getFuseDocuments(index);

    if (!documents) {
      documents = getElasticDocuments(index);
    }

    if (!documents.length) {
      showMessage('شاخص جست‌وجو خالی است یا قالب آن شناخته نشد.');
      return;
    }

    function search(query) {
      var normalizedQuery = normalize(query);

      if (!normalizedQuery) {
        clearResults();
        return;
      }

      var words = normalizedQuery.split(' ').filter(Boolean);

      var matches = documents.filter(function (doc) {
        var text = normalize([
          doc.title,
          doc.body,
          doc.description,
          doc.content,
          doc.url,
          doc.path
        ].join(' '));

        return words.every(function (word) {
          return text.indexOf(word) !== -1;
        });
      });

      results.replaceChildren();

      if (!matches.length) {
        showMessage('نتیجه‌ای برای این عبارت پیدا نشد.');
        return;
      }

      matches.slice(0, 30).forEach(function (doc) {
        var title = doc.title || doc.url || 'مطلب آرشیو';
        var body = doc.description || doc.body || doc.content || '';
        var preview = String(body)
          .replace(/\s+/g, ' ')
          .trim()
          .slice(0, 180);

        addResult(doc.url || doc.path || '#', title, preview);
      });

      results.hidden = false;
    }

    var timer = null;

    input.addEventListener('input', function () {
      if (timer) clearTimeout(timer);

      timer = setTimeout(function () {
        try {
          search(input.value);
        } catch (error) {
          console.error('Search error:', error);
          showMessage('در اجرای جست‌وجو خطایی رخ داد.');
        }
      }, 180);
    });

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        clearResults();
      }
    });

    document.addEventListener('click', function (event) {
      if (
        event.target !== input &&
        !results.contains(event.target)
      ) {
        results.hidden = true;
      }
    });

    console.log('Search ready. Documents:', documents.length);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startSearch);
  } else {
    startSearch();
  }
})();
