window.LUS_X_NEWS = {
  "updatedAt": "2026-12-30T07:35:51.458Z",
  "items": [
    {
      "time": "16:03",
      "title": "年末終値6万1060円 年1万円超上昇",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608178?source=rss",
      "publishedAt": "2026-12-30T07:03:50.000Z",
      "xQuery": "年末終値6万1060円 年1万円超上昇"
    },
    {
      "time": "15:13",
      "title": "北海道で15台絡む事故 路面は圧雪",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608169?source=rss",
      "publishedAt": "2026-12-30T06:13:50.000Z",
      "xQuery": "北海道で15台絡む事故 路面は圧雪"
    },
    {
      "time": "15:28",
      "title": "隣人男性への強盗殺人疑い 再逮捕",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608173?source=rss",
      "publishedAt": "2026-12-30T06:28:52.000Z",
      "xQuery": "隣人男性への強盗殺人疑い 再逮捕"
    },
    {
      "time": "15:17",
      "title": "秋葉原のミルクスタンド 休業へ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608172?source=rss",
      "publishedAt": "2026-12-30T06:17:09.000Z",
      "xQuery": "秋葉原のミルクスタンド 休業へ"
    },
    {
      "time": "15:12",
      "title": "ファンがAIで作る原作の続き 波紋",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608170?source=rss",
      "publishedAt": "2026-12-30T06:12:40.000Z",
      "xQuery": "ファンがAIで作る原作の続き 波紋"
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
