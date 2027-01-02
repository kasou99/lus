window.LUS_X_NEWS = {
  "updatedAt": "2027-01-02T01:38:08.026Z",
  "items": [
    {
      "time": "10:17",
      "title": "速報箱根 早大がトップで3区に",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608525?source=rss",
      "publishedAt": "2027-01-02T01:17:55.000Z",
      "xQuery": "速報箱根 早大がトップで3区に"
    },
    {
      "time": "10:29",
      "title": "福島県 短時間大雪の気象防災速報",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608526?source=rss",
      "publishedAt": "2027-01-02T01:29:55.000Z",
      "xQuery": "福島県 短時間大雪の気象防災速報"
    },
    {
      "time": "09:53",
      "title": "イラン 米イスラエルに報復を表明",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608522?source=rss",
      "publishedAt": "2027-01-02T00:53:33.000Z",
      "xQuery": "イラン 米イスラエルに報復を表明"
    },
    {
      "time": "09:09",
      "title": "米大統領 イランに大規模攻撃表明",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608515?source=rss",
      "publishedAt": "2027-01-02T00:09:06.000Z",
      "xQuery": "米大統領 イランに大規模攻撃表明"
    },
    {
      "time": "07:35",
      "title": "陸自OB グループ内で過激な言動",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608506?source=rss",
      "publishedAt": "2027-01-01T22:35:28.000Z",
      "xQuery": "陸自OB グループ内で過激な言動"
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
