window.LUS_X_NEWS = {
  "updatedAt": "2026-12-13T06:21:00.001Z",
  "items": [
    {
      "time": "13:16",
      "title": "九州南部や沖縄など 竜巻に注意",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606071?source=rss",
      "publishedAt": "2026-12-13T04:16:14.000Z",
      "xQuery": "九州南部や沖縄など 竜巻に注意"
    },
    {
      "time": "12:54",
      "title": "米中間選挙 下院の全議席が確定",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606069?source=rss",
      "publishedAt": "2026-12-13T03:54:57.000Z",
      "xQuery": "米中間選挙 下院の全議席が確定"
    },
    {
      "time": "14:08",
      "title": "6人搬送 運転手らアルコール検出",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606076?source=rss",
      "publishedAt": "2026-12-13T05:08:49.000Z",
      "xQuery": "6人搬送 運転手らアルコール検出"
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
      "time": "14:57",
      "title": "養鶏場で火災 ひな2万羽焼ける",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606082?source=rss",
      "publishedAt": "2026-12-13T05:57:47.000Z",
      "xQuery": "養鶏場で火災 ひな2万羽焼ける"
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
