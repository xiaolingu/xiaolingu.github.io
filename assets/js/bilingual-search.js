---
layout: null
---
(() => {
  // Use literal matches so Chinese phrases work without a word segmenter.
  const lang = document.documentElement.lang;
  {% capture papers %}{% include publications.md %}{% endcapture %}
  const papers = {{ papers | markdownify | strip_html | normalize_whitespace | jsonify }};
  const pages = [
    {% assign profiles = site.pages | where: 'layout', 'bilingual' %}
    {% assign entries = profiles | concat: site.posts %}
    {% for entry in entries %}{% unless entry.search == false %}
      {% assign title = entry.title | default: site.title %}
      {% if entry.lang == 'zh-CN' %}{% assign title = entry.title | default: site.title_zh %}{% endif %}
      {
        lang: {{ entry.lang | default: 'en' | jsonify }},
        url: {{ entry.url | relative_url | jsonify }},
        title: {{ title | jsonify }},
        text: {% if entry.url contains '/publication/' %}papers{% else %}{{ entry.content | strip_html | normalize_whitespace | jsonify }}{% endif %}
      },
    {% endunless %}{% endfor %}
  ].filter(page => page.lang === lang);

  const results = document.getElementById('results');
  document.getElementById('search').addEventListener('input', event => {
    const query = event.target.value.trim().toLowerCase();
    results.replaceChildren();
    if (!query) return;

    const terms = query.split(/\s+/);
    const matches = pages.filter(page => {
      const text = (page.title + ' ' + page.text).toLowerCase();
      return terms.every(term => text.includes(term));
    });
    const count = document.createElement('p');
    count.className = 'results__found';
    count.textContent = lang === 'zh-CN' ? '找到 ' + matches.length + ' 条结果' : matches.length + ' result(s) found';
    results.append(count);
    for (const page of matches) {
      const heading = document.createElement('h2');
      const link = document.createElement('a');
      link.href = page.url;
      link.textContent = page.title;
      heading.append(link);
      results.append(heading);
    }
  });
})();
