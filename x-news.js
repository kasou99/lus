window.LUS_X_NEWS = {
  "updatedAt": "2026-12-08T21:35:59.130Z",
  "items": [
    {
      "time": "06:25",
      "title": "皇后雅子さま63歳 被災地への思い",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605532?source=rss",
      "publishedAt": "2026-12-08T21:25:58.000Z",
      "xQuery": "皇后雅子さま63歳 被災地への思い"
    },
    {
      "time": "22:30",
      "title": "関文科相側 寄付金巡り記載不一致",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605521?source=rss",
      "publishedAt": "2026-12-08T13:30:02.000Z",
      "xQuery": "関文科相側 寄付金巡り記載不一致"
    },
    {
      "time": "22:25",
      "title": "世田谷殺害 長女が不審者巡り相談",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605519?source=rss",
      "publishedAt": "2026-12-08T13:25:47.000Z",
      "xQuery": "世田谷殺害 長女が不審者巡り相談"
    },
    {
      "time": "06:19",
      "title": "「ゲイ狩り」疑い 中高生4人逮捕",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605531?source=rss",
      "publishedAt": "2026-12-08T21:19:40.000Z",
      "xQuery": "「ゲイ狩り」疑い 中高生4人逮捕"
    },
    {
      "time": "23:40",
      "title": "ニパウイルス疑い2人死亡 インド",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605527?source=rss",
      "publishedAt": "2026-12-08T14:40:38.000Z",
      "xQuery": "ニパウイルス疑い2人死亡 インド"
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
