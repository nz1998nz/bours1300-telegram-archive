
(function () {
  function startSearch() {
    const input =
      document.getElementById('site-search') ||
      document.querySelector('.site-search input') ||
      document.querySelector('input[type="search"]');

    if (!input) {
      console.error('Search: input not found');
      return;
    }

    let results = document.getElementById('search-results');

    if (!results) {
      results = document.createElement('ul');
      results.id = 'search-results';
      input.parentNode.appendChild(results);
    }

    function showMessage(message) {
      results.innerHTML = '<li>' + message + '</li>';
      results.hidden = false;
    }

    function normalize(value) {
      return String(value || '')
        .replace(/[يى]/g, 'ی')
        .replace(/ك/g, 'ک')
        .replace(/[ۀة]/g, 'ه')
        .replace(/[\u064B-\u065F\u0670]/g, '')
        .replace(/\u200c/g, ' ')
        .replace(/\s+/g, ' ')
        .toLowerCase()
        .trim();
    }

    function escapeHTML(value) {
      return String(value).replace(/[&<>"']/g, function (c) {
        return {
          '&': '&amp;',
          '<': '&lt;',
          '>': '&gt;',
          '"': '&quot;',
          "'": '&#39;'
        }[c];
      });
    }

    if (!window.elasticlunr) {
      showMessage('خطا: کتابخانه جست‌وجو بارگذاری نشده است.');
      return;
    }

    if (!window.searchIndex) {
      showMessage('خطا: شاخص جست‌وجو بارگذاری نشده است.');
      return;
    }

    let index;

    try {
      index = window.elasticlunr.Index.load(window.searchIndex);
    } catch (error) {
      showMessage('خطا در خواندن شاخص: ' + escapeHTML(error.message));
      return;
    }

    const store = index.documentStore;
    const docs = store && store.docs ? store.docs : {};
    const refs = Object.keys(docs);

    if (!refs.length) {
      showMessage('شاخص بارگذاری شد، اما هیچ سندی داخل آن نیست.');
      return;
    }

    results.hidden = true;
    results.innerHTML = '';

    function search(term) {
      const query = normalize(term);

      if (!query) {
        results.innerHTML = '';
        results.hidden = true;
        return;
      }

      const words = query.split(' ').filter(Boolean);
      const found = [];

      refs.forEach(function (ref) {
        let doc = {};

        try {
          doc = store.getDoc(ref) || docs[ref] || {};
        } catch (error) {
          doc = docs[ref] || {};
        }

        let content = '';

        try {
          content = JSON.stringify(doc);
        } catch (error) {
          content = String(doc);
        }

        content = normalize(content);

        if (words.every(function (word) {
          return content.includes(word);
        })) {
          found.push({ ref: ref, doc: doc });
        }
      });

      if (!found.length) {
        showMessage('نتیجه‌ای برای این عبارت پیدا نشد.');
        return;
      }

      results.innerHTML = found.slice(0, 20).map(function (item) {
        const doc = item.doc || {};
        const title = doc.title || item.ref;
        const body = doc.body || doc.description || '';
        const preview = String(body || title)
          .replace(/\s+/g, ' ')
          .slice(0, 180);

        return '<li><a href="' + escapeHTML(item.ref) + '">' +
          escapeHTML(preview || title) +
          '</a></li>';
      }).join('');

      results.hidden = false;
    }

    let timer;

    input.addEventListener('input', function () {
      clearTimeout(timer);

      timer = setTimeout(function () {
        try {
          search(input.value);
        } catch (error) {
          showMessage('خطای جست‌وجو: ' + escapeHTML(error.message));
        }
      }, 200);
    });

    input.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        results.hidden = true;
      }
    });

    document.addEventListener('click', function (event) {
      if (event.target !== input && !results.contains(event.target)) {
        results.hidden = true;
      }
    });

    showMessage('موتور جست‌وجو آماده است. تعداد اسناد: ' + refs.length);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startSearch);
  } else {
    startSearch();
  }
})();
