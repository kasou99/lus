window.LUS_X_NEWS = {
  "updatedAt": "2026-12-02T22:38:53.100Z",
  "items": [
    {
      "time": "22:39",
      "title": "高市氏 21年の関氏パーティー参加",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604848?source=rss",
      "publishedAt": "2026-12-02T13:39:40.000Z",
      "xQuery": "高市氏 21年の関氏パーティー参加"
    },
    {
      "time": "06:39",
      "title": "日米財務相会談を実施へ 円安焦点",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604856?source=rss",
      "publishedAt": "2026-12-02T21:39:34.000Z",
      "xQuery": "日米財務相会談を実施へ 円安焦点"
    },
    {
      "time": "22:45",
      "title": "ルフィ事件 なぜ異例の死刑求刑",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604849?source=rss",
      "publishedAt": "2026-12-02T13:45:22.000Z",
      "xQuery": "ルフィ事件 なぜ異例の死刑求刑"
    },
    {
      "time": "07:18",
      "title": "イノシシと衝突 バイクの男性死亡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604858?source=rss",
      "publishedAt": "2026-12-02T22:18:12.000Z",
      "xQuery": "イノシシと衝突 バイクの男性死亡"
    },
    {
      "time": "06:15",
      "title": "乳児に暴行し死なせた疑い 父逮捕",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604855?source=rss",
      "publishedAt": "2026-12-02T21:15:37.000Z",
      "xQuery": "乳児に暴行し死なせた疑い 父逮捕"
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
