window.LUS_X_NEWS = {
  "updatedAt": "2026-12-09T09:40:35.448Z",
  "items": [
    {
      "time": "17:53",
      "title": "JAL不具合復旧 10日は通常運航へ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605619?source=rss",
      "publishedAt": "2026-12-09T08:53:51.000Z",
      "xQuery": "JAL不具合復旧 10日は通常運航へ"
    },
    {
      "time": "17:50",
      "title": "日本兵特攻の恐怖語る 米兵の手紙",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605620?source=rss",
      "publishedAt": "2026-12-09T08:50:51.000Z",
      "xQuery": "日本兵特攻の恐怖語る 米兵の手紙"
    },
    {
      "time": "17:38",
      "title": "出産無償化 妊婦に約2万円給付案",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605610?source=rss",
      "publishedAt": "2026-12-09T08:38:12.000Z",
      "xQuery": "出産無償化 妊婦に約2万円給付案"
    },
    {
      "time": "17:26",
      "title": "高3男子が10月から行方不明 青森",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605614?source=rss",
      "publishedAt": "2026-12-09T08:26:41.000Z",
      "xQuery": "高3男子が10月から行方不明 青森"
    },
    {
      "time": "17:25",
      "title": "16歳未満と性交で終身刑も 英政府",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605611?source=rss",
      "publishedAt": "2026-12-09T08:25:34.000Z",
      "xQuery": "16歳未満と性交で終身刑も 英政府"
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
