window.LUS_X_NEWS = {
  "updatedAt": "2026-12-19T03:11:46.213Z",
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
      "time": "08:41",
      "title": "米当局者 安保3文書巡り「支持」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606763?source=rss",
      "publishedAt": "2026-12-18T23:41:40.000Z",
      "xQuery": "米当局者 安保3文書巡り「支持」"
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
      "time": "11:34",
      "title": "墜落の小型機を引き揚げ 3人死亡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606787?source=rss",
      "publishedAt": "2026-12-19T02:34:38.000Z",
      "xQuery": "墜落の小型機を引き揚げ 3人死亡"
    },
    {
      "time": "09:21",
      "title": "NYで道路大規模陥没 老朽化課題",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606773?source=rss",
      "publishedAt": "2026-12-19T00:21:57.000Z",
      "xQuery": "NYで道路大規模陥没 老朽化課題"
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
