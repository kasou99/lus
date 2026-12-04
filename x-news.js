window.LUS_X_NEWS = {
  "updatedAt": "2026-12-04T14:36:20.751Z",
  "items": [
    {
      "time": "23:08",
      "title": "米11月雇用6000人減 予想下回る",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605074?source=rss",
      "publishedAt": "2026-12-04T14:08:22.000Z",
      "xQuery": "米11月雇用6000人減 予想下回る"
    },
    {
      "time": "22:52",
      "title": "6-8日 西日本中心に雨量多い予報",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605072?source=rss",
      "publishedAt": "2026-12-04T13:52:05.000Z",
      "xQuery": "6-8日 西日本中心に雨量多い予報"
    },
    {
      "time": "22:29",
      "title": "備蓄米の保管 3年に短縮する方針",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605068?source=rss",
      "publishedAt": "2026-12-04T13:29:28.000Z",
      "xQuery": "備蓄米の保管 3年に短縮する方針"
    },
    {
      "time": "22:05",
      "title": "妻遺体遺棄疑い 夫は遅刻し出勤か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605065?source=rss",
      "publishedAt": "2026-12-04T13:05:20.000Z",
      "xQuery": "妻遺体遺棄疑い 夫は遅刻し出勤か"
    },
    {
      "time": "22:36",
      "title": "共同通信記者が市職員に暴力行為",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605069?source=rss",
      "publishedAt": "2026-12-04T13:36:52.000Z",
      "xQuery": "共同通信記者が市職員に暴力行為"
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
