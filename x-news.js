window.LUS_X_NEWS = {
  "updatedAt": "2026-12-17T12:12:58.128Z",
  "items": [
    {
      "time": "20:09",
      "title": "小型機墜落 乗員3人の死亡確認",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606605?source=rss",
      "publishedAt": "2026-12-17T11:09:12.000Z",
      "xQuery": "小型機墜落 乗員3人の死亡確認"
    },
    {
      "time": "19:18",
      "title": "米中の「貿易休戦」延長する方針",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606601?source=rss",
      "publishedAt": "2026-12-17T10:18:38.000Z",
      "xQuery": "米中の「貿易休戦」延長する方針"
    },
    {
      "time": "19:33",
      "title": "第3子1000万円案に反対半数 調査",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606602?source=rss",
      "publishedAt": "2026-12-17T10:33:35.000Z",
      "xQuery": "第3子1000万円案に反対半数 調査"
    },
    {
      "time": "20:38",
      "title": "上野で金4千万円相当盗難 2人逃走",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606607?source=rss",
      "publishedAt": "2026-12-17T11:38:06.000Z",
      "xQuery": "上野で金4千万円相当盗難 2人逃走"
    },
    {
      "time": "20:23",
      "title": "複数の教員休養 搬送事例は複数回",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606603?source=rss",
      "publishedAt": "2026-12-17T11:23:14.000Z",
      "xQuery": "複数の教員休養 搬送事例は複数回"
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
