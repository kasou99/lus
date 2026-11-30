window.LUS_X_NEWS = {
  "updatedAt": "2026-11-30T05:14:00.250Z",
  "items": [
    {
      "time": "12:33",
      "title": "2遺体 男が生徒の投稿を見て接触",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604536?source=rss",
      "publishedAt": "2026-11-30T03:33:59.000Z",
      "xQuery": "2遺体 男が生徒の投稿を見て接触"
    },
    {
      "time": "13:09",
      "title": "アリューシャン列島でM7.5の地震",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604539?source=rss",
      "publishedAt": "2026-11-30T04:09:45.000Z",
      "xQuery": "アリューシャン列島でM7.5の地震"
    },
    {
      "time": "11:23",
      "title": "iDeCoの掛け金上限 12月から拡大",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604521?source=rss",
      "publishedAt": "2026-11-30T02:23:29.000Z",
      "xQuery": "iDeCoの掛け金上限 12月から拡大"
    },
    {
      "time": "11:25",
      "title": "異例 子どもの自転車側に過失100%",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604524?source=rss",
      "publishedAt": "2026-11-30T02:25:09.000Z",
      "xQuery": "異例 子どもの自転車側に過失100%"
    },
    {
      "time": "12:45",
      "title": "ベビーカー押す女性 事故で重体か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604537?source=rss",
      "publishedAt": "2026-11-30T03:45:44.000Z",
      "xQuery": "ベビーカー押す女性 事故で重体か"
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
