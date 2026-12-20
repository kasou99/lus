window.LUS_X_NEWS = {
  "updatedAt": "2026-12-20T07:11:33.518Z",
  "items": [
    {
      "time": "13:19",
      "title": "関東甲信は平地も次第に雪 注意を",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606927?source=rss",
      "publishedAt": "2026-12-20T04:19:44.000Z",
      "xQuery": "関東甲信は平地も次第に雪 注意を"
    },
    {
      "time": "15:34",
      "title": "関東の雪はどうなる 識者の見解",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606939?source=rss",
      "publishedAt": "2026-12-20T06:34:47.000Z",
      "xQuery": "関東の雪はどうなる 識者の見解"
    },
    {
      "time": "14:23",
      "title": "物価高で限界 閉店決めた洋菓子店",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606932?source=rss",
      "publishedAt": "2026-12-20T05:23:58.000Z",
      "xQuery": "物価高で限界 閉店決めた洋菓子店"
    },
    {
      "time": "15:38",
      "title": "固定電話やめた 役場で試行錯誤",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606942?source=rss",
      "publishedAt": "2026-12-20T06:38:16.000Z",
      "xQuery": "固定電話やめた 役場で試行錯誤"
    },
    {
      "time": "15:58",
      "title": "安倍元首相の銅像建立 台湾・台南",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606945?source=rss",
      "publishedAt": "2026-12-20T06:58:51.000Z",
      "xQuery": "安倍元首相の銅像建立 台湾・台南"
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
