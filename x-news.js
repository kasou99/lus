window.LUS_X_NEWS = {
  "updatedAt": "2026-12-13T13:36:13.083Z",
  "items": [
    {
      "time": "19:33",
      "title": "露 新型ICBMを2カ月前に実戦配備",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606113?source=rss",
      "publishedAt": "2026-12-13T10:33:18.000Z",
      "xQuery": "露 新型ICBMを2カ月前に実戦配備"
    },
    {
      "time": "21:02",
      "title": "小型機墜落 海底の機体に乗員3人",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606122?source=rss",
      "publishedAt": "2026-12-13T12:02:20.000Z",
      "xQuery": "小型機墜落 海底の機体に乗員3人"
    },
    {
      "time": "22:22",
      "title": "利上げ公算大 住宅ローン負担は",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606127?source=rss",
      "publishedAt": "2026-12-13T13:22:23.000Z",
      "xQuery": "利上げ公算大 住宅ローン負担は"
    },
    {
      "time": "21:26",
      "title": "モーニングサージ 血圧上昇に注意",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606121?source=rss",
      "publishedAt": "2026-12-13T12:26:13.000Z",
      "xQuery": "モーニングサージ 血圧上昇に注意"
    },
    {
      "time": "22:15",
      "title": "印で脱走のトラ捕獲 ゾウ2頭投入",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606126?source=rss",
      "publishedAt": "2026-12-13T13:15:42.000Z",
      "xQuery": "印で脱走のトラ捕獲 ゾウ2頭投入"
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
