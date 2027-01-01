window.LUS_X_NEWS = {
  "updatedAt": "2027-01-01T01:38:41.915Z",
  "items": [
    {
      "time": "10:06",
      "title": "珠洲を「現代集落」へ 続く挑戦",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608416?source=rss",
      "publishedAt": "2027-01-01T01:06:48.000Z",
      "xQuery": "珠洲を「現代集落」へ 続く挑戦"
    },
    {
      "time": "09:28",
      "title": "フーシ派 紅海南部に機雷敷設か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608411?source=rss",
      "publishedAt": "2027-01-01T00:28:36.000Z",
      "xQuery": "フーシ派 紅海南部に機雷敷設か"
    },
    {
      "time": "09:46",
      "title": "こどもNISAスタート 年間60万円",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608413?source=rss",
      "publishedAt": "2027-01-01T00:46:09.000Z",
      "xQuery": "こどもNISAスタート 年間60万円"
    },
    {
      "time": "08:36",
      "title": "郵便料金値上げ方針 はがき120円",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608406?source=rss",
      "publishedAt": "2026-12-31T23:36:33.000Z",
      "xQuery": "郵便料金値上げ方針 はがき120円"
    },
    {
      "time": "10:05",
      "title": "ボウリング場 喉痛み訴え12人搬送",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608417?source=rss",
      "publishedAt": "2027-01-01T01:05:38.000Z",
      "xQuery": "ボウリング場 喉痛み訴え12人搬送"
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
