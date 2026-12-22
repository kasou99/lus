window.LUS_X_NEWS = {
  "updatedAt": "2026-12-22T13:10:36.063Z",
  "items": [
    {
      "time": "21:42",
      "title": "関文科相の交代論 政権内で再浮上",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607238?source=rss",
      "publishedAt": "2026-12-22T12:42:34.000Z",
      "xQuery": "関文科相の交代論 政権内で再浮上"
    },
    {
      "time": "20:42",
      "title": "隊員死亡 なぜ大臣に重大性届かず",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607220?source=rss",
      "publishedAt": "2026-12-22T11:42:23.000Z",
      "xQuery": "隊員死亡 なぜ大臣に重大性届かず"
    },
    {
      "time": "20:59",
      "title": "26日～27日 西日本で警報級大雪か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607234?source=rss",
      "publishedAt": "2026-12-22T11:59:46.000Z",
      "xQuery": "26日～27日 西日本で警報級大雪か"
    },
    {
      "time": "19:46",
      "title": "ソニーグループの本社ビル 売却へ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607229?source=rss",
      "publishedAt": "2026-12-22T10:46:53.000Z",
      "xQuery": "ソニーグループの本社ビル 売却へ"
    },
    {
      "time": "21:55",
      "title": "匿流と暴力団の騒動か 計14人検挙",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607239?source=rss",
      "publishedAt": "2026-12-22T12:55:26.000Z",
      "xQuery": "匿流と暴力団の騒動か 計14人検挙"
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
