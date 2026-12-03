window.LUS_X_NEWS = {
  "updatedAt": "2026-12-03T02:47:04.131Z",
  "items": [
    {
      "time": "10:55",
      "title": "失効免許の流用 10府県警でも確認",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604883?source=rss",
      "publishedAt": "2026-12-03T01:55:42.000Z",
      "xQuery": "失効免許の流用 10府県警でも確認"
    },
    {
      "time": "10:21",
      "title": "文科相巡る問題 野党幕引き許さず",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604879?source=rss",
      "publishedAt": "2026-12-03T01:21:40.000Z",
      "xQuery": "文科相巡る問題 野党幕引き許さず"
    },
    {
      "time": "10:48",
      "title": "ガソリン価格 3日から補助金縮小",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604882?source=rss",
      "publishedAt": "2026-12-03T01:48:38.000Z",
      "xQuery": "ガソリン価格 3日から補助金縮小"
    },
    {
      "time": "11:17",
      "title": "車に衝突され池に転落 男性が溺死",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604885?source=rss",
      "publishedAt": "2026-12-03T02:17:51.000Z",
      "xQuery": "車に衝突され池に転落 男性が溺死"
    },
    {
      "time": "10:22",
      "title": "東京と地方の年収差 最大251万円",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604876?source=rss",
      "publishedAt": "2026-12-03T01:22:11.000Z",
      "xQuery": "東京と地方の年収差 最大251万円"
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
