window.LUS_X_NEWS = {
  "updatedAt": "2026-12-19T00:25:03.303Z",
  "items": [
    {
      "time": "08:11",
      "title": "介護報酬 実質5%台に引き上げへ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606764?source=rss",
      "publishedAt": "2026-12-18T23:11:12.000Z",
      "xQuery": "介護報酬 実質5%台に引き上げへ"
    },
    {
      "time": "01:21",
      "title": "北海道三陸沖 後発巨大地震に注意",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606752?source=rss",
      "publishedAt": "2026-12-18T16:21:10.000Z",
      "xQuery": "北海道三陸沖 後発巨大地震に注意"
    },
    {
      "time": "07:53",
      "title": "北海道で5強 建物の壁崩れる被害",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606759?source=rss",
      "publishedAt": "2026-12-18T22:53:38.000Z",
      "xQuery": "北海道で5強 建物の壁崩れる被害"
    },
    {
      "time": "08:55",
      "title": "関東20-21日雪予想 23区降雪5cmか",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606767?source=rss",
      "publishedAt": "2026-12-18T23:55:58.000Z",
      "xQuery": "関東20-21日雪予想 23区降雪5cmか"
    },
    {
      "time": "07:59",
      "title": "うめく声 常軌逸した「訓練」動画",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606761?source=rss",
      "publishedAt": "2026-12-18T22:59:01.000Z",
      "xQuery": "うめく声 常軌逸した「訓練」動画"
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
