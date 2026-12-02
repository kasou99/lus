window.LUS_X_NEWS = {
  "updatedAt": "2026-12-02T02:46:02.806Z",
  "items": [
    {
      "time": "11:03",
      "title": "陸自再編案 10年で定員1万人減",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604760?source=rss",
      "publishedAt": "2026-12-02T02:03:46.000Z",
      "xQuery": "陸自再編案 10年で定員1万人減"
    },
    {
      "time": "09:00",
      "title": "フアンCEO 米議会で疑惑を否定",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604749?source=rss",
      "publishedAt": "2026-12-02T00:00:09.000Z",
      "xQuery": "フアンCEO 米議会で疑惑を否定"
    },
    {
      "time": "10:24",
      "title": "著名経営者らバフェット氏を追悼",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604757?source=rss",
      "publishedAt": "2026-12-02T01:24:11.000Z",
      "xQuery": "著名経営者らバフェット氏を追悼"
    },
    {
      "time": "10:59",
      "title": "身寄りのない高齢者 搬送時の実態",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604759?source=rss",
      "publishedAt": "2026-12-02T01:59:12.000Z",
      "xQuery": "身寄りのない高齢者 搬送時の実態"
    },
    {
      "time": "09:38",
      "title": "MLBロックアウト突入を「予告」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604751?source=rss",
      "publishedAt": "2026-12-02T00:38:16.000Z",
      "xQuery": "MLBロックアウト突入を「予告」"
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
