window.LUS_X_NEWS = {
  "updatedAt": "2026-12-06T14:35:04.965Z",
  "items": [
    {
      "time": "21:59",
      "title": "米 日本の防衛費規模に不満伝達",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605294?source=rss",
      "publishedAt": "2026-12-06T12:59:25.000Z",
      "xQuery": "米 日本の防衛費規模に不満伝達"
    },
    {
      "time": "22:17",
      "title": "前橋市のクマ巡る対応 専門家指摘",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605297?source=rss",
      "publishedAt": "2026-12-06T13:17:46.000Z",
      "xQuery": "前橋市のクマ巡る対応 専門家指摘"
    },
    {
      "time": "22:20",
      "title": "露兵70万人死亡推計 露外相認めず",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605296?source=rss",
      "publishedAt": "2026-12-06T13:20:23.000Z",
      "xQuery": "露兵70万人死亡推計 露外相認めず"
    },
    {
      "time": "21:56",
      "title": "半導体対中密輸か 台湾NVIDIA社員",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605295?source=rss",
      "publishedAt": "2026-12-06T12:56:12.000Z",
      "xQuery": "半導体対中密輸か 台湾NVIDIA社員"
    },
    {
      "time": "20:00",
      "title": "九份観光で不明の邦人か 遺体発見",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605277?source=rss",
      "publishedAt": "2026-12-06T11:00:04.000Z",
      "xQuery": "九份観光で不明の邦人か 遺体発見"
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
