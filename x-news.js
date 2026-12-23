window.LUS_X_NEWS = {
  "updatedAt": "2026-12-23T06:17:30.161Z",
  "items": [
    {
      "time": "13:52",
      "title": "来年度予算案過去最大に 首相表明",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607310?source=rss",
      "publishedAt": "2026-12-23T04:52:17.000Z",
      "xQuery": "来年度予算案過去最大に 首相表明"
    },
    {
      "time": "13:00",
      "title": "IMF ウクライナ融資16億ドル承認",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607300?source=rss",
      "publishedAt": "2026-12-23T04:00:23.000Z",
      "xQuery": "IMF ウクライナ融資16億ドル承認"
    },
    {
      "time": "14:11",
      "title": "26日 関東の平地でも雪の可能性",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607311?source=rss",
      "publishedAt": "2026-12-23T05:11:12.000Z",
      "xQuery": "26日 関東の平地でも雪の可能性"
    },
    {
      "time": "12:52",
      "title": "脱線事故 1人が頭部打撲の重傷",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607298?source=rss",
      "publishedAt": "2026-12-23T03:52:55.000Z",
      "xQuery": "脱線事故 1人が頭部打撲の重傷"
    },
    {
      "time": "14:05",
      "title": "トヨタ 27年世界生産1000万台計画",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607309?source=rss",
      "publishedAt": "2026-12-23T05:05:39.000Z",
      "xQuery": "トヨタ 27年世界生産1000万台計画"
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
