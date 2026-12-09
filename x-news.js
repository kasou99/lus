window.LUS_X_NEWS = {
  "updatedAt": "2026-12-09T08:40:44.208Z",
  "items": [
    {
      "time": "17:12",
      "title": "北ミサイル2回発射もすでに落下か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605607?source=rss",
      "publishedAt": "2026-12-09T08:12:38.000Z",
      "xQuery": "北ミサイル2回発射もすでに落下か"
    },
    {
      "time": "17:28",
      "title": "同性婚訴訟 最高裁で3月に弁論",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605613?source=rss",
      "publishedAt": "2026-12-09T08:28:15.000Z",
      "xQuery": "同性婚訴訟 最高裁で3月に弁論"
    },
    {
      "time": "17:16",
      "title": "原発廃棄物の埋設地 廃止を初認可",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605606?source=rss",
      "publishedAt": "2026-12-09T08:16:41.000Z",
      "xQuery": "原発廃棄物の埋設地 廃止を初認可"
    },
    {
      "time": "17:26",
      "title": "高3男子が10月から行方不明 青森",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605614?source=rss",
      "publishedAt": "2026-12-09T08:26:41.000Z",
      "xQuery": "高3男子が10月から行方不明 青森"
    },
    {
      "time": "16:24",
      "title": "羽田などシステム障害 80便超欠航",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605601?source=rss",
      "publishedAt": "2026-12-09T07:24:33.000Z",
      "xQuery": "羽田などシステム障害 80便超欠航"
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
