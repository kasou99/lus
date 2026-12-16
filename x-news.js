window.LUS_X_NEWS = {
  "updatedAt": "2026-12-16T03:11:28.625Z",
  "items": [
    {
      "time": "11:19",
      "title": "防衛省の報告巡り首相「反省を」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606419?source=rss",
      "publishedAt": "2026-12-16T02:19:45.000Z",
      "xQuery": "防衛省の報告巡り首相「反省を」"
    },
    {
      "time": "11:12",
      "title": "小売り各社 食料品減税へ準備加速",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606418?source=rss",
      "publishedAt": "2026-12-16T02:12:52.000Z",
      "xQuery": "小売り各社 食料品減税へ準備加速"
    },
    {
      "time": "10:29",
      "title": "東京都心で20日降雪の可能性 注意",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606414?source=rss",
      "publishedAt": "2026-12-16T01:29:59.000Z",
      "xQuery": "東京都心で20日降雪の可能性 注意"
    },
    {
      "time": "11:52",
      "title": "EU AIによる解雇禁止へ法案提案",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606424?source=rss",
      "publishedAt": "2026-12-16T02:52:25.000Z",
      "xQuery": "EU AIによる解雇禁止へ法案提案"
    },
    {
      "time": "11:32",
      "title": "飲酒ひき逃げで妻失う 夫の悲しみ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606422?source=rss",
      "publishedAt": "2026-12-16T02:32:40.000Z",
      "xQuery": "飲酒ひき逃げで妻失う 夫の悲しみ"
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
