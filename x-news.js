window.LUS_X_NEWS = {
  "updatedAt": "2026-12-24T01:11:25.231Z",
  "items": [
    {
      "time": "08:12",
      "title": "栃木強殺 主導役に懸賞金800万円",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607392?source=rss",
      "publishedAt": "2026-12-23T23:12:31.000Z",
      "xQuery": "栃木強殺 主導役に懸賞金800万円"
    },
    {
      "time": "07:59",
      "title": "露軍への偽装勧誘 タイ人救出要請",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607391?source=rss",
      "publishedAt": "2026-12-23T22:59:49.000Z",
      "xQuery": "露軍への偽装勧誘 タイ人救出要請"
    },
    {
      "time": "08:43",
      "title": "京成事故 3・4両目を切断し撤去へ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607397?source=rss",
      "publishedAt": "2026-12-23T23:43:34.000Z",
      "xQuery": "京成事故 3・4両目を切断し撤去へ"
    },
    {
      "time": "09:36",
      "title": "トランプ氏 イーストウッド氏追悼",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607402?source=rss",
      "publishedAt": "2026-12-24T00:36:33.000Z",
      "xQuery": "トランプ氏 イーストウッド氏追悼"
    },
    {
      "time": "08:35",
      "title": "ミヤマクワガタ352日生存 日本新",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607396?source=rss",
      "publishedAt": "2026-12-23T23:35:13.000Z",
      "xQuery": "ミヤマクワガタ352日生存 日本新"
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
