window.LUS_X_NEWS = {
  "updatedAt": "2027-01-01T07:35:21.028Z",
  "items": [
    {
      "time": "15:44",
      "title": "日本海側 7日頃まで雪続く恐れ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608453?source=rss",
      "publishedAt": "2027-01-01T06:44:05.000Z",
      "xQuery": "日本海側 7日頃まで雪続く恐れ"
    },
    {
      "time": "16:18",
      "title": "元日に各地で火災相次ぐ 7人死亡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608456?source=rss",
      "publishedAt": "2027-01-01T07:18:51.000Z",
      "xQuery": "元日に各地で火災相次ぐ 7人死亡"
    },
    {
      "time": "14:46",
      "title": "大雪や強風影響 鉄道フライト情報",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608450?source=rss",
      "publishedAt": "2027-01-01T05:46:20.000Z",
      "xQuery": "大雪や強風影響 鉄道フライト情報"
    },
    {
      "time": "15:45",
      "title": "元日の明治神宮で倒木 5人けが",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608454?source=rss",
      "publishedAt": "2027-01-01T06:45:21.000Z",
      "xQuery": "元日の明治神宮で倒木 5人けが"
    },
    {
      "time": "16:28",
      "title": "東京都の強風 現地からのSNS投稿",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608457?source=rss",
      "publishedAt": "2027-01-01T07:28:23.000Z",
      "xQuery": "東京都の強風 現地からのSNS投稿"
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
