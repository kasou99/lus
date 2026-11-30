window.LUS_X_NEWS = {
  "updatedAt": "2026-11-30T21:36:13.554Z",
  "items": [
    {
      "time": "22:59",
      "title": "2遺体 1人は10代から20代の女性か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604617?source=rss",
      "publishedAt": "2026-11-30T13:59:54.000Z",
      "xQuery": "2遺体 1人は10代から20代の女性か"
    },
    {
      "time": "21:59",
      "title": "ハウス食品 710億円で壱番屋譲渡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604608?source=rss",
      "publishedAt": "2026-11-30T12:59:28.000Z",
      "xQuery": "ハウス食品 710億円で壱番屋譲渡"
    },
    {
      "time": "21:31",
      "title": "第3子に1千万円案 萩生田氏が苦言",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604601?source=rss",
      "publishedAt": "2026-11-30T12:31:33.000Z",
      "xQuery": "第3子に1千万円案 萩生田氏が苦言"
    },
    {
      "time": "23:30",
      "title": "駅で女性死亡 後ろから押したと男",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604618?source=rss",
      "publishedAt": "2026-11-30T14:30:36.000Z",
      "xQuery": "駅で女性死亡 後ろから押したと男"
    },
    {
      "time": "23:25",
      "title": "アルカリ性廃液浴びる 男性が死亡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604619?source=rss",
      "publishedAt": "2026-11-30T14:25:08.000Z",
      "xQuery": "アルカリ性廃液浴びる 男性が死亡"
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
