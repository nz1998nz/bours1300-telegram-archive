(function () {
  const input = document.getElementById('site-search');
  const results = document.getElementById('search-results');

  if (!input || !results || !window.elasticlunr || !window.searchIndex) {
    return;
  }

  const index = elasticlunr.Index.load(window.searchIndex);

  function normalize(value) {
    return String(value || '')
      .replace(/ي/g, 'ی')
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

  function render(items) {
    if (!items.length) {
      results.innerHTML = '<li>نتیجه‌ای پیدا نشد.</li>';
      results.hidden = false;
      return;
    }

    results.innerHTML = items.map(function (item) {
      const doc = item.doc || {};
      const body = doc.body || doc.description || '';
      const title = doc.title || '';
      const content = String(body).replace(/\s+/g, ' ').trim();

      const label = content
        ? (content.length > 180
            ? content.slice(0, 180) + '…'
            : content)
        : (title || item.ref);

      return '<li><a href="' + escapeHTML(item.ref) + '">' +
        escapeHTML(label) + '</a></li>';
    }).join('');

    results.hidden = false;
  }

  function search(term) {
    const query = normalize(term);

    if (!query) {
      results.innerHTML = '';
      results.hidden = true;
      return;
    }

    const docs = index.documentStore.docs || {};
    const words = query.split(' ').filter(Boolean);
    const found = [];

    Object.keys(docs).forEach(function (ref) {
      const doc = index.documentStore.getDoc(ref) || {};

      const content = normalize(
        (doc.title || '') + ' ' +
        (doc.body || '') + ' ' +
        (doc.description || '')
      );

      if (words.every(function (word) {
        return content.includes(word);
      })) {
        found.push({
          ref: ref,
          doc: doc
        });
      }
    });

    render(found.slice(0, 20));
  }

  let timer;

  input.addEventListener('input', function () {
    clearTimeout(timer);

    timer = setTimeout(function () {
      search(input.value);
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
})();
