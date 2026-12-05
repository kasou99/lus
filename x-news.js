window.LUS_X_NEWS = {
  "updatedAt": "2026-12-05T23:09:04.640Z",
  "items": [
    {
      "time": "07:45",
      "title": "九州-北陸 12月として異例の大雨",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605194?source=rss",
      "publishedAt": "2026-12-05T22:45:23.000Z",
      "xQuery": "九州-北陸 12月として異例の大雨"
    },
    {
      "time": "08:03",
      "title": "元少佐の銃殺刑を執行 アメリカ軍",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605196?source=rss",
      "publishedAt": "2026-12-05T23:03:10.000Z",
      "xQuery": "元少佐の銃殺刑を執行 アメリカ軍"
    },
    {
      "time": "07:31",
      "title": "飲食店オーナーを刺した疑い 逮捕",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605191?source=rss",
      "publishedAt": "2026-12-05T22:31:28.000Z",
      "xQuery": "飲食店オーナーを刺した疑い 逮捕"
    },
    {
      "time": "07:43",
      "title": "気球から落下し死亡 スタッフか",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605193?source=rss",
      "publishedAt": "2026-12-05T22:43:57.000Z",
      "xQuery": "気球から落下し死亡 スタッフか"
    },
    {
      "time": "08:01",
      "title": "前橋市 クマに住民2人襲われけが",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605197?source=rss",
      "publishedAt": "2026-12-05T23:01:02.000Z",
      "xQuery": "前橋市 クマに住民2人襲われけが"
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
