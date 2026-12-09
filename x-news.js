window.LUS_X_NEWS = {
  "updatedAt": "2026-12-09T02:38:15.216Z",
  "items": [
    {
      "time": "10:24",
      "title": "イランGDP 1年で25%減ると米試算",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605554?source=rss",
      "publishedAt": "2026-12-09T01:24:13.000Z",
      "xQuery": "イランGDP 1年で25%減ると米試算"
    },
    {
      "time": "08:26",
      "title": "消費減税 与党「逆転可決」の構え",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605543?source=rss",
      "publishedAt": "2026-12-08T23:26:41.000Z",
      "xQuery": "消費減税 与党「逆転可決」の構え"
    },
    {
      "time": "11:00",
      "title": "広島の歯科医院で発砲か 2人死亡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605558?source=rss",
      "publishedAt": "2026-12-09T02:00:59.000Z",
      "xQuery": "広島の歯科医院で発砲か 2人死亡"
    },
    {
      "time": "11:16",
      "title": "死亡の陸尉 訓練参加見送る意向も",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605557?source=rss",
      "publishedAt": "2026-12-09T02:16:30.000Z",
      "xQuery": "死亡の陸尉 訓練参加見送る意向も"
    },
    {
      "time": "11:07",
      "title": "フーシ派 サウジ高層ビルに攻撃か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605556?source=rss",
      "publishedAt": "2026-12-09T02:07:41.000Z",
      "xQuery": "フーシ派 サウジ高層ビルに攻撃か"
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
