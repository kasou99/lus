window.LUS_X_NEWS = {
  "updatedAt": "2026-12-13T04:40:14.964Z",
  "items": [
    {
      "time": "12:54",
      "title": "米中間選挙 下院の全議席が確定",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606069?source=rss",
      "publishedAt": "2026-12-13T03:54:57.000Z",
      "xQuery": "米中間選挙 下院の全議席が確定"
    },
    {
      "time": "11:20",
      "title": "新潜水艦に極超音速弾を配備 調整",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606060?source=rss",
      "publishedAt": "2026-12-13T02:20:21.000Z",
      "xQuery": "新潜水艦に極超音速弾を配備 調整"
    },
    {
      "time": "11:29",
      "title": "全日空 会員サービスを一時停止",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606061?source=rss",
      "publishedAt": "2026-12-13T02:29:45.000Z",
      "xQuery": "全日空 会員サービスを一時停止"
    },
    {
      "time": "13:14",
      "title": "車が蛇行 歩道に乗り上げ2人死傷",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606072?source=rss",
      "publishedAt": "2026-12-13T04:14:09.000Z",
      "xQuery": "車が蛇行 歩道に乗り上げ2人死傷"
    },
    {
      "time": "12:09",
      "title": "集合住宅の女性遺体は28歳の住人",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606065?source=rss",
      "publishedAt": "2026-12-13T03:09:37.000Z",
      "xQuery": "集合住宅の女性遺体は28歳の住人"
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
