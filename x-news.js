window.LUS_X_NEWS = {
  "updatedAt": "2026-12-17T02:14:34.785Z",
  "items": [
    {
      "time": "08:42",
      "title": "自衛官ら逮捕 傷害致死容疑も視野",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606519?source=rss",
      "publishedAt": "2026-12-16T23:42:35.000Z",
      "xQuery": "自衛官ら逮捕 傷害致死容疑も視野"
    },
    {
      "time": "09:52",
      "title": "イスラエルが国連軍誤射 4人死亡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606523?source=rss",
      "publishedAt": "2026-12-17T00:52:02.000Z",
      "xQuery": "イスラエルが国連軍誤射 4人死亡"
    },
    {
      "time": "10:35",
      "title": "キャリア官僚秋採用 倍率は13.6倍",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606527?source=rss",
      "publishedAt": "2026-12-17T01:35:31.000Z",
      "xQuery": "キャリア官僚秋採用 倍率は13.6倍"
    },
    {
      "time": "09:43",
      "title": "車が6台に衝突し11人重軽傷 逃走",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606525?source=rss",
      "publishedAt": "2026-12-17T00:43:59.000Z",
      "xQuery": "車が6台に衝突し11人重軽傷 逃走"
    },
    {
      "time": "10:26",
      "title": "路上で刺されるなど2人負傷 大阪",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606531?source=rss",
      "publishedAt": "2026-12-17T01:26:08.000Z",
      "xQuery": "路上で刺されるなど2人負傷 大阪"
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
