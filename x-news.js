window.LUS_X_NEWS = {
  "updatedAt": "2026-12-07T13:13:05.635Z",
  "items": [
    {
      "time": "20:09",
      "title": "消費減税 公明党が参院でも反対へ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605399?source=rss",
      "publishedAt": "2026-12-07T11:09:58.000Z",
      "xQuery": "消費減税 公明党が参院でも反対へ"
    },
    {
      "time": "20:01",
      "title": "日本の在留資格 厳格化の流れか",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605402?source=rss",
      "publishedAt": "2026-12-07T11:01:23.000Z",
      "xQuery": "日本の在留資格 厳格化の流れか"
    },
    {
      "time": "21:27",
      "title": "テスラとSpaceX合併協議打ち切り",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605409?source=rss",
      "publishedAt": "2026-12-07T12:27:50.000Z",
      "xQuery": "テスラとSpaceX合併協議打ち切り"
    },
    {
      "time": "21:59",
      "title": "京都男児殺害 来年1/18に初公判",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605412?source=rss",
      "publishedAt": "2026-12-07T12:59:59.000Z",
      "xQuery": "京都男児殺害 来年1/18に初公判"
    },
    {
      "time": "21:49",
      "title": "中国 反日教育ないと小池氏に反論",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605411?source=rss",
      "publishedAt": "2026-12-07T12:49:22.000Z",
      "xQuery": "中国 反日教育ないと小池氏に反論"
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
