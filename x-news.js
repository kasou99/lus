window.LUS_X_NEWS = {
  "updatedAt": "2026-11-30T13:13:30.068Z",
  "items": [
    {
      "time": "20:18",
      "title": "過疎地スーパー維持へ税優遇調整",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604596?source=rss",
      "publishedAt": "2026-11-30T11:18:27.000Z",
      "xQuery": "過疎地スーパー維持へ税優遇調整"
    },
    {
      "time": "18:46",
      "title": "外国人政策の厳格化 欧米の今",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604589?source=rss",
      "publishedAt": "2026-11-30T09:46:00.000Z",
      "xQuery": "外国人政策の厳格化 欧米の今"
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
      "time": "21:50",
      "title": "住宅ローン変動金利 2行引き上げ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604604?source=rss",
      "publishedAt": "2026-11-30T12:50:23.000Z",
      "xQuery": "住宅ローン変動金利 2行引き上げ"
    },
    {
      "time": "21:46",
      "title": "知人を暴行し死なせた疑い 男逮捕",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604602?source=rss",
      "publishedAt": "2026-11-30T12:46:37.000Z",
      "xQuery": "知人を暴行し死なせた疑い 男逮捕"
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
