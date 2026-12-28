window.LUS_X_NEWS = {
  "updatedAt": "2026-12-28T00:29:29.120Z",
  "items": [
    {
      "time": "09:08",
      "title": "半導体輸出規制 米大統領が容認へ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607876?source=rss",
      "publishedAt": "2026-12-28T00:08:17.000Z",
      "xQuery": "半導体輸出規制 米大統領が容認へ"
    },
    {
      "time": "08:22",
      "title": "施設外分娩 24年に全国で651件",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607869?source=rss",
      "publishedAt": "2026-12-27T23:22:52.000Z",
      "xQuery": "施設外分娩 24年に全国で651件"
    },
    {
      "time": "08:15",
      "title": "私的訓練 逮捕前OBが「陳述書」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607868?source=rss",
      "publishedAt": "2026-12-27T23:15:19.000Z",
      "xQuery": "私的訓練 逮捕前OBが「陳述書」"
    },
    {
      "time": "08:48",
      "title": "民泊なぜ「公害」に 研究員が解説",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607874?source=rss",
      "publishedAt": "2026-12-27T23:48:13.000Z",
      "xQuery": "民泊なぜ「公害」に 研究員が解説"
    },
    {
      "time": "08:25",
      "title": "パリ百貨店BHV 170年の歴史に幕",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607870?source=rss",
      "publishedAt": "2026-12-27T23:25:05.000Z",
      "xQuery": "パリ百貨店BHV 170年の歴史に幕"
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
