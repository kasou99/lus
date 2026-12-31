window.LUS_X_NEWS = {
  "updatedAt": "2026-12-31T04:12:30.619Z",
  "items": [
    {
      "time": "11:07",
      "title": "キューバ大統領 米国に降伏しない",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608276?source=rss",
      "publishedAt": "2026-12-31T02:07:25.000Z",
      "xQuery": "キューバ大統領 米国に降伏しない"
    },
    {
      "time": "12:45",
      "title": "高校生の自殺増加 届かない支援",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608285?source=rss",
      "publishedAt": "2026-12-31T03:45:55.000Z",
      "xQuery": "高校生の自殺増加 届かない支援"
    },
    {
      "time": "11:59",
      "title": "新聞販売店火災 3人の死因が判明",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608281?source=rss",
      "publishedAt": "2026-12-31T02:59:28.000Z",
      "xQuery": "新聞販売店火災 3人の死因が判明"
    },
    {
      "time": "11:43",
      "title": "アルゼンチンで猛暑に 37人が死亡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608280?source=rss",
      "publishedAt": "2026-12-31T02:43:00.000Z",
      "xQuery": "アルゼンチンで猛暑に 37人が死亡"
    },
    {
      "time": "12:35",
      "title": "少女雑誌の憲法付録巡り 識者見解",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608284?source=rss",
      "publishedAt": "2026-12-31T03:35:16.000Z",
      "xQuery": "少女雑誌の憲法付録巡り 識者見解"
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
