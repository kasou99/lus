window.LUS_X_NEWS = {
  "updatedAt": "2027-01-01T00:30:14.253Z",
  "items": [
    {
      "time": "07:54",
      "title": "能登地震3年 復興住宅は完成5%",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608401?source=rss",
      "publishedAt": "2026-12-31T22:54:43.000Z",
      "xQuery": "能登地震3年 復興住宅は完成5%"
    },
    {
      "time": "08:40",
      "title": "米のキューバ攻撃 展開は不透明",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608405?source=rss",
      "publishedAt": "2026-12-31T23:40:31.000Z",
      "xQuery": "米のキューバ攻撃 展開は不透明"
    },
    {
      "time": "07:36",
      "title": "逮捕の陸自OB 50人をグループ化",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608400?source=rss",
      "publishedAt": "2026-12-31T22:36:19.000Z",
      "xQuery": "逮捕の陸自OB 50人をグループ化"
    },
    {
      "time": "08:36",
      "title": "郵便料金値上げ方針 はがき120円",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608406?source=rss",
      "publishedAt": "2026-12-31T23:36:33.000Z",
      "xQuery": "郵便料金値上げ方針 はがき120円"
    },
    {
      "time": "08:19",
      "title": "各地の「初日の出」SNS上の投稿",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608404?source=rss",
      "publishedAt": "2026-12-31T23:19:23.000Z",
      "xQuery": "各地の「初日の出」SNS上の投稿"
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
