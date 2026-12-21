window.LUS_X_NEWS = {
  "updatedAt": "2026-12-21T06:48:42.393Z",
  "items": [
    {
      "time": "14:05",
      "title": "300万円を会長室に 福岡県元議長",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607059?source=rss",
      "publishedAt": "2026-12-21T05:05:29.000Z",
      "xQuery": "300万円を会長室に 福岡県元議長"
    },
    {
      "time": "13:43",
      "title": "憲法学者の樋口陽一さん死去 92歳",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607054?source=rss",
      "publishedAt": "2026-12-21T04:43:18.000Z",
      "xQuery": "憲法学者の樋口陽一さん死去 92歳"
    },
    {
      "time": "14:16",
      "title": "民主改革の会支持率0.0% FNN調査",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607058?source=rss",
      "publishedAt": "2026-12-21T05:16:09.000Z",
      "xQuery": "民主改革の会支持率0.0% FNN調査"
    },
    {
      "time": "14:51",
      "title": "国道トンネルで車両火災 39人搬送",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607061?source=rss",
      "publishedAt": "2026-12-21T05:51:37.000Z",
      "xQuery": "国道トンネルで車両火災 39人搬送"
    },
    {
      "time": "13:13",
      "title": "「タコベル」が日本で増えぬ背景",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607050?source=rss",
      "publishedAt": "2026-12-21T04:13:17.000Z",
      "xQuery": "「タコベル」が日本で増えぬ背景"
    }
  ]
};

(function renderLusXNews() {
  const data = window.LUS_X_NEWS || { items: [] };

  function escapeX(value) {
    return String(value || "").replace(/[&<>"']/g, (char) => {
      if (char === "&") return "&amp;";
      if (char === "<") return "&lt;";
      if (char === ">") return "&gt;";
      if (char === '"') return "&quot;";
      return "&#039;";
    });
  }

  function xSearchUrl(item) {
    const query = item.xQuery || item.originalTitle || item.title || "";
    return "https://x.com/search?q=" + encodeURIComponent(query + " lang:ja") + "&src=typed_query&f=live";
  }

  function render() {
    const grid = document.querySelector(".news-grid.headline-mode");
    if (!grid) return false;

    let card = document.querySelector("#xTrendCard");
    if (!card) {
      card = document.createElement("article");
      card.className = "headline-card x-trend-card";
      card.id = "xTrendCard";
      grid.prepend(card);
    }

    const items = (data.items || []).slice(0, 5);
    card.innerHTML = `
      <div class="headline-top"><h3>Xで追う人気ニュースTop5</h3><span>新着順</span></div>
      <div id="xTrendHeadlines">
        ${items.length ? items.map((item) => `
          <a class="headline-item" href="${xSearchUrl(item)}" target="_blank" rel="noopener">
            <span class="headline-time">${escapeX(item.time || "速報")}</span>
            <span><strong class="headline-title">${escapeX(item.title)}</strong><span class="headline-source">${item.translated ? "自動翻訳 / " : ""}Xの新着投稿を開く / ${escapeX(item.source || "ニュース")}</span></span>
          </a>
        `).join("") : `<p class="headline-error">Xで追う見出しを準備中です。</p>`}
      </div>
    `;
    return true;
  }

  function scheduleRender() {
    let count = 0;
    const tick = () => {
      render();
      count += 1;
      if (count < 10) setTimeout(tick, 450);
    };
    tick();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", scheduleRender);
  } else {
    scheduleRender();
  }

  document.addEventListener("change", (event) => {
    if (event.target && event.target.id === "newsRegionSelect") setTimeout(render, 700);
  });
})();
