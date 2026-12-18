window.LUS_X_NEWS = {
  "updatedAt": "2026-12-18T00:44:48.136Z",
  "items": [
    {
      "time": "09:27",
      "title": "日本版DBSシステム改修へ101億円",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606649?source=rss",
      "publishedAt": "2026-12-18T00:27:55.000Z",
      "xQuery": "日本版DBSシステム改修へ101億円"
    },
    {
      "time": "09:32",
      "title": "防衛相 監察で私の責任も明らかに",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606651?source=rss",
      "publishedAt": "2026-12-18T00:32:11.000Z",
      "xQuery": "防衛相 監察で私の責任も明らかに"
    },
    {
      "time": "08:22",
      "title": "陸尉死亡 押収のスマホに暴行動画",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606641?source=rss",
      "publishedAt": "2026-12-17T23:22:00.000Z",
      "xQuery": "陸尉死亡 押収のスマホに暴行動画"
    },
    {
      "time": "09:13",
      "title": "無人餃子店が激減 ブームなぜ終了",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606647?source=rss",
      "publishedAt": "2026-12-18T00:13:00.000Z",
      "xQuery": "無人餃子店が激減 ブームなぜ終了"
    },
    {
      "time": "09:05",
      "title": "東横INNなぜぬいぐるみ専用ベッド",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606645?source=rss",
      "publishedAt": "2026-12-18T00:05:02.000Z",
      "xQuery": "東横INNなぜぬいぐるみ専用ベッド"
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
