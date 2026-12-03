window.LUS_X_NEWS = {
  "updatedAt": "2026-12-03T14:43:03.421Z",
  "items": [
    {
      "time": "22:45",
      "title": "在留資格「高度専門職」厳格化へ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604970?source=rss",
      "publishedAt": "2026-12-03T13:45:55.000Z",
      "xQuery": "在留資格「高度専門職」厳格化へ"
    },
    {
      "time": "22:36",
      "title": "リニアトンネル掘削完了は25%程度",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604967?source=rss",
      "publishedAt": "2026-12-03T13:36:10.000Z",
      "xQuery": "リニアトンネル掘削完了は25%程度"
    },
    {
      "time": "22:42",
      "title": "富岳への不正アクセス 理研が謝罪",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604969?source=rss",
      "publishedAt": "2026-12-03T13:42:02.000Z",
      "xQuery": "富岳への不正アクセス 理研が謝罪"
    },
    {
      "time": "21:00",
      "title": "AI玩具 子に贈る前に考えたい点",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604960?source=rss",
      "publishedAt": "2026-12-03T12:00:50.000Z",
      "xQuery": "AI玩具 子に贈る前に考えたい点"
    },
    {
      "time": "23:22",
      "title": "ブラック化は承知 教員志す大学生",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604974?source=rss",
      "publishedAt": "2026-12-03T14:22:36.000Z",
      "xQuery": "ブラック化は承知 教員志す大学生"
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
