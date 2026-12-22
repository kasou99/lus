window.LUS_X_NEWS = {
  "updatedAt": "2026-12-22T20:35:40.028Z",
  "items": [
    {
      "time": "22:57",
      "title": "岩手の日テレ系フジ系 経営統合へ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607251?source=rss",
      "publishedAt": "2026-12-22T13:57:35.000Z",
      "xQuery": "岩手の日テレ系フジ系 経営統合へ"
    },
    {
      "time": "23:24",
      "title": "生活扶助基準額 11.1%引き上げへ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607253?source=rss",
      "publishedAt": "2026-12-22T14:24:53.000Z",
      "xQuery": "生活扶助基準額 11.1%引き上げへ"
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
      "time": "22:59",
      "title": "市議ポンコツ発言問題 問責案可決",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607247?source=rss",
      "publishedAt": "2026-12-22T13:59:37.000Z",
      "xQuery": "市議ポンコツ発言問題 問責案可決"
    },
    {
      "time": "23:24",
      "title": "福岡県議会で資料なくなる 盗難か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607250?source=rss",
      "publishedAt": "2026-12-22T14:24:43.000Z",
      "xQuery": "福岡県議会で資料なくなる 盗難か"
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
