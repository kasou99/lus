window.LUS_X_NEWS = {
  "updatedAt": "2027-01-02T06:15:29.599Z",
  "items": [
    {
      "time": "14:54",
      "title": "JAL 羽田の手荷物預けで不具合",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608558?source=rss",
      "publishedAt": "2027-01-02T05:54:01.000Z",
      "xQuery": "JAL 羽田の手荷物預けで不具合"
    },
    {
      "time": "12:46",
      "title": "皇居で新年一般参賀 陛下のお言葉",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608540?source=rss",
      "publishedAt": "2027-01-02T03:46:53.000Z",
      "xQuery": "皇居で新年一般参賀 陛下のお言葉"
    },
    {
      "time": "14:42",
      "title": "米軍「大規模爆風爆弾」を投下",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608557?source=rss",
      "publishedAt": "2027-01-02T05:42:53.000Z",
      "xQuery": "米軍「大規模爆風爆弾」を投下"
    },
    {
      "time": "12:46",
      "title": "iOS 27搭載機狙う攻撃キット発見",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608536?source=rss",
      "publishedAt": "2027-01-02T03:46:41.000Z",
      "xQuery": "iOS 27搭載機狙う攻撃キット発見"
    },
    {
      "time": "12:52",
      "title": "雪道で車がスタック NGの操作は",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608523?source=rss",
      "publishedAt": "2027-01-02T03:52:48.000Z",
      "xQuery": "雪道で車がスタック NGの操作は"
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
