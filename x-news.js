window.LUS_X_NEWS = {
  "updatedAt": "2026-12-16T10:35:37.862Z",
  "items": [
    {
      "time": "18:07",
      "title": "アスベスト労災認定 年千人超続く",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606472?source=rss",
      "publishedAt": "2026-12-16T09:07:01.000Z",
      "xQuery": "アスベスト労災認定 年千人超続く"
    },
    {
      "time": "18:14",
      "title": "子が夜泣き 眠れぬ母が集うカフェ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606478?source=rss",
      "publishedAt": "2026-12-16T09:14:34.000Z",
      "xQuery": "子が夜泣き 眠れぬ母が集うカフェ"
    },
    {
      "time": "17:01",
      "title": "歩道のアーケード倒壊 3人下敷き",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606459?source=rss",
      "publishedAt": "2026-12-16T08:01:33.000Z",
      "xQuery": "歩道のアーケード倒壊 3人下敷き"
    },
    {
      "time": "19:16",
      "title": "妻の事故時SP不在は防衛相の判断",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606480?source=rss",
      "publishedAt": "2026-12-16T10:16:51.000Z",
      "xQuery": "妻の事故時SP不在は防衛相の判断"
    },
    {
      "time": "17:01",
      "title": "アシアナ航空 38年の歴史に幕",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606461?source=rss",
      "publishedAt": "2026-12-16T08:01:29.000Z",
      "xQuery": "アシアナ航空 38年の歴史に幕"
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
