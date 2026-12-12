window.LUS_X_NEWS = {
  "updatedAt": "2026-12-12T05:38:03.778Z",
  "items": [
    {
      "time": "12:29",
      "title": "小型機捜索 新たな手掛かりなし",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605944?source=rss",
      "publishedAt": "2026-12-12T03:29:01.000Z",
      "xQuery": "小型機捜索 新たな手掛かりなし"
    },
    {
      "time": "12:05",
      "title": "静岡県職員 定年1年前まで受験可",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605939?source=rss",
      "publishedAt": "2026-12-12T03:05:12.000Z",
      "xQuery": "静岡県職員 定年1年前まで受験可"
    },
    {
      "time": "13:42",
      "title": "高市内閣の若者支持急落 JNN調査",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605950?source=rss",
      "publishedAt": "2026-12-12T04:42:09.000Z",
      "xQuery": "高市内閣の若者支持急落 JNN調査"
    },
    {
      "time": "14:01",
      "title": "旅行業の倒産 前年の1.4倍に増加",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605951?source=rss",
      "publishedAt": "2026-12-12T05:01:57.000Z",
      "xQuery": "旅行業の倒産 前年の1.4倍に増加"
    },
    {
      "time": "12:25",
      "title": "横浜市で水道管破裂か 水10m噴出",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605943?source=rss",
      "publishedAt": "2026-12-12T03:25:42.000Z",
      "xQuery": "横浜市で水道管破裂か 水10m噴出"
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
