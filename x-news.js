window.LUS_X_NEWS = {
  "updatedAt": "2026-12-19T12:34:44.026Z",
  "items": [
    {
      "time": "19:19",
      "title": "20日午後～ 関東の山沿い大雪恐れ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606850?source=rss",
      "publishedAt": "2026-12-19T10:19:09.000Z",
      "xQuery": "20日午後～ 関東の山沿い大雪恐れ"
    },
    {
      "time": "20:13",
      "title": "ウ大統領 一時停戦は「良い機会」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606855?source=rss",
      "publishedAt": "2026-12-19T11:13:13.000Z",
      "xQuery": "ウ大統領 一時停戦は「良い機会」"
    },
    {
      "time": "18:56",
      "title": "公園に車 女性死亡し女児が穴転落",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606842?source=rss",
      "publishedAt": "2026-12-19T09:56:23.000Z",
      "xQuery": "公園に車 女性死亡し女児が穴転落"
    },
    {
      "time": "20:22",
      "title": "AI利用料が増大 企業の悩みの種に",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606856?source=rss",
      "publishedAt": "2026-12-19T11:22:58.000Z",
      "xQuery": "AI利用料が増大 企業の悩みの種に"
    },
    {
      "time": "19:41",
      "title": "利上げ決定 住宅購入者「想定外」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606851?source=rss",
      "publishedAt": "2026-12-19T10:41:59.000Z",
      "xQuery": "利上げ決定 住宅購入者「想定外」"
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
