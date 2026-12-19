window.LUS_X_NEWS = {
  "updatedAt": "2026-12-19T04:11:48.353Z",
  "items": [
    {
      "time": "11:18",
      "title": "後発地震情報 持ち出し品の携帯を",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606786?source=rss",
      "publishedAt": "2026-12-19T02:18:35.000Z",
      "xQuery": "後発地震情報 持ち出し品の携帯を"
    },
    {
      "time": "12:25",
      "title": "関東20-21日大雪恐れ 交通影響か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606791?source=rss",
      "publishedAt": "2026-12-19T03:25:05.000Z",
      "xQuery": "関東20-21日大雪恐れ 交通影響か"
    },
    {
      "time": "10:15",
      "title": "住宅ローン 識者「冷静な判断を」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606782?source=rss",
      "publishedAt": "2026-12-19T01:15:25.000Z",
      "xQuery": "住宅ローン 識者「冷静な判断を」"
    },
    {
      "time": "11:42",
      "title": "変わる駅ナカ なぜラーメン店増加",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606788?source=rss",
      "publishedAt": "2026-12-19T02:42:19.000Z",
      "xQuery": "変わる駅ナカ なぜラーメン店増加"
    },
    {
      "time": "12:56",
      "title": "松竹鍵の盗難相次ぐ 代えなく悲鳴",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606796?source=rss",
      "publishedAt": "2026-12-19T03:56:52.000Z",
      "xQuery": "松竹鍵の盗難相次ぐ 代えなく悲鳴"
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
