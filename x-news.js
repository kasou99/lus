window.LUS_X_NEWS = {
  "updatedAt": "2026-12-03T01:51:30.919Z",
  "items": [
    {
      "time": "10:21",
      "title": "文科相巡る問題 野党幕引き許さず",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604879?source=rss",
      "publishedAt": "2026-12-03T01:21:40.000Z",
      "xQuery": "文科相巡る問題 野党幕引き許さず"
    },
    {
      "time": "08:14",
      "title": "九州から東北 突風や強い雨に注意",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604864?source=rss",
      "publishedAt": "2026-12-02T23:14:59.000Z",
      "xQuery": "九州から東北 突風や強い雨に注意"
    },
    {
      "time": "10:14",
      "title": "現役世代の保険料負担軽減へ 調整",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604877?source=rss",
      "publishedAt": "2026-12-03T01:14:32.000Z",
      "xQuery": "現役世代の保険料負担軽減へ 調整"
    },
    {
      "time": "08:38",
      "title": "拘束記者「目的外の活動」露当局",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604866?source=rss",
      "publishedAt": "2026-12-02T23:38:50.000Z",
      "xQuery": "拘束記者「目的外の活動」露当局"
    },
    {
      "time": "09:07",
      "title": "米フォード SUV80万台をリコール",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604871?source=rss",
      "publishedAt": "2026-12-03T00:07:00.000Z",
      "xQuery": "米フォード SUV80万台をリコール"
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
