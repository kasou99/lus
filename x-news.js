window.LUS_X_NEWS = {
  "updatedAt": "2026-12-23T01:11:10.001Z",
  "items": [
    {
      "time": "10:00",
      "title": "京成押上線で脱線事故 けが人複数",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607278?source=rss",
      "publishedAt": "2026-12-23T01:00:29.000Z",
      "xQuery": "京成押上線で脱線事故 けが人複数"
    },
    {
      "time": "07:59",
      "title": "衆院の定数削減法案 熟議に乏しく",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607266?source=rss",
      "publishedAt": "2026-12-22T22:59:03.000Z",
      "xQuery": "衆院の定数削減法案 熟議に乏しく"
    },
    {
      "time": "08:53",
      "title": "訪問看護で心のケア受ける子急増",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607272?source=rss",
      "publishedAt": "2026-12-22T23:53:15.000Z",
      "xQuery": "訪問看護で心のケア受ける子急増"
    },
    {
      "time": "08:53",
      "title": "米大統領 イスラエル新首相と会談",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607273?source=rss",
      "publishedAt": "2026-12-22T23:53:28.000Z",
      "xQuery": "米大統領 イスラエル新首相と会談"
    },
    {
      "time": "07:52",
      "title": "万博跡地にミャクミャク像設置案",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607265?source=rss",
      "publishedAt": "2026-12-22T22:52:17.000Z",
      "xQuery": "万博跡地にミャクミャク像設置案"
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
