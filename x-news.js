window.LUS_X_NEWS = {
  "updatedAt": "2026-12-04T09:35:24.883Z",
  "items": [
    {
      "time": "18:06",
      "title": "住宅密集地で火災 大阪・藤井寺",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605047?source=rss",
      "publishedAt": "2026-12-04T09:06:45.000Z",
      "xQuery": "住宅密集地で火災 大阪・藤井寺"
    },
    {
      "time": "17:52",
      "title": "国民民主党 浅野哲副代表を処分へ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605046?source=rss",
      "publishedAt": "2026-12-04T08:52:23.000Z",
      "xQuery": "国民民主党 浅野哲副代表を処分へ"
    },
    {
      "time": "17:54",
      "title": "都ギフト8422万円分 不正利用被害",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605044?source=rss",
      "publishedAt": "2026-12-04T08:54:46.000Z",
      "xQuery": "都ギフト8422万円分 不正利用被害"
    },
    {
      "time": "16:56",
      "title": "横須賀市長が辞職願「心身限界」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605041?source=rss",
      "publishedAt": "2026-12-04T07:56:44.000Z",
      "xQuery": "横須賀市長が辞職願「心身限界」"
    },
    {
      "time": "18:27",
      "title": "過熱する「NISAブーム」背景は",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605052?source=rss",
      "publishedAt": "2026-12-04T09:27:36.000Z",
      "xQuery": "過熱する「NISAブーム」背景は"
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
