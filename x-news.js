window.LUS_X_NEWS = {
  "updatedAt": "2027-01-02T13:34:55.317Z",
  "items": [
    {
      "time": "18:58",
      "title": "大雪予報 全国の鉄道フライト情報",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608599?source=rss",
      "publishedAt": "2027-01-02T09:58:52.000Z",
      "xQuery": "大雪予報 全国の鉄道フライト情報"
    },
    {
      "time": "19:57",
      "title": "首相 イラン巡り「国際法尊重を」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608607?source=rss",
      "publishedAt": "2027-01-02T10:57:39.000Z",
      "xQuery": "首相 イラン巡り「国際法尊重を」"
    },
    {
      "time": "21:38",
      "title": "モジタバ師死亡報道 イラン側否定",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608619?source=rss",
      "publishedAt": "2027-01-02T12:38:09.000Z",
      "xQuery": "モジタバ師死亡報道 イラン側否定"
    },
    {
      "time": "21:31",
      "title": "24年羽田事故 JAL機乗客語る機内",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608617?source=rss",
      "publishedAt": "2027-01-02T12:31:49.000Z",
      "xQuery": "24年羽田事故 JAL機乗客語る機内"
    },
    {
      "time": "21:18",
      "title": "雪に埋もれた車から70代遺体 稚内",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608612?source=rss",
      "publishedAt": "2027-01-02T12:18:18.000Z",
      "xQuery": "雪に埋もれた車から70代遺体 稚内"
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
