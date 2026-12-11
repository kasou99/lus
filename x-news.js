window.LUS_X_NEWS = {
  "updatedAt": "2026-12-11T23:12:27.441Z",
  "items": [
    {
      "time": "22:10",
      "title": "5年間の防衛費66兆3000億円 首相",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605897?source=rss",
      "publishedAt": "2026-12-11T13:10:31.000Z",
      "xQuery": "5年間の防衛費66兆3000億円 首相"
    },
    {
      "time": "23:07",
      "title": "国会会期23日まで延長 衆院が議決",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605905?source=rss",
      "publishedAt": "2026-12-11T14:07:34.000Z",
      "xQuery": "国会会期23日まで延長 衆院が議決"
    },
    {
      "time": "07:44",
      "title": "楽天証券の見舞金 なぜ2000円?",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605914?source=rss",
      "publishedAt": "2026-12-11T22:44:51.000Z",
      "xQuery": "楽天証券の見舞金 なぜ2000円?"
    },
    {
      "time": "07:35",
      "title": "取引中トレカ奪われ 数百万円分か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605912?source=rss",
      "publishedAt": "2026-12-11T22:35:35.000Z",
      "xQuery": "取引中トレカ奪われ 数百万円分か"
    },
    {
      "time": "07:28",
      "title": "陸自隊員死亡「指導役」が脅迫か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605910?source=rss",
      "publishedAt": "2026-12-11T22:28:24.000Z",
      "xQuery": "陸自隊員死亡「指導役」が脅迫か"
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
