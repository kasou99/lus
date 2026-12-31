window.LUS_X_NEWS = {
  "updatedAt": "2026-12-31T10:35:26.221Z",
  "items": [
    {
      "time": "17:33",
      "title": "元日は全国的に大荒れ 移動時注意",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608318?source=rss",
      "publishedAt": "2026-12-31T08:33:35.000Z",
      "xQuery": "元日は全国的に大荒れ 移動時注意"
    },
    {
      "time": "19:12",
      "title": "JR西 1日と2日で一部運休可能性",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608340?source=rss",
      "publishedAt": "2026-12-31T10:12:40.000Z",
      "xQuery": "JR西 1日と2日で一部運休可能性"
    },
    {
      "time": "18:31",
      "title": "もし雪道で立ち往生したら 注意点",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608329?source=rss",
      "publishedAt": "2026-12-31T09:31:39.000Z",
      "xQuery": "もし雪道で立ち往生したら 注意点"
    },
    {
      "time": "17:50",
      "title": "2歳の娘を殺害疑い 42歳の女逮捕",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608322?source=rss",
      "publishedAt": "2026-12-31T08:50:40.000Z",
      "xQuery": "2歳の娘を殺害疑い 42歳の女逮捕"
    },
    {
      "time": "17:47",
      "title": "年末宝くじ抽せん ハプニング連発",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608324?source=rss",
      "publishedAt": "2026-12-31T08:47:26.000Z",
      "xQuery": "年末宝くじ抽せん ハプニング連発"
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
