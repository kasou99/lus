window.LUS_X_NEWS = {
  "updatedAt": "2027-01-02T04:11:28.717Z",
  "items": [
    {
      "time": "12:18",
      "title": "速報箱根 中大が首位で最終5区に",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608539?source=rss",
      "publishedAt": "2027-01-02T03:18:37.000Z",
      "xQuery": "速報箱根 中大が首位で最終5区に"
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
      "time": "12:33",
      "title": "イラン政権中枢の保守強硬派死亡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608537?source=rss",
      "publishedAt": "2027-01-02T03:33:42.000Z",
      "xQuery": "イラン政権中枢の保守強硬派死亡"
    },
    {
      "time": "07:50",
      "title": "露とウ 年末年始の一時停戦が終了",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608508?source=rss",
      "publishedAt": "2027-01-01T22:50:05.000Z",
      "xQuery": "露とウ 年末年始の一時停戦が終了"
    },
    {
      "time": "12:46",
      "title": "iOS 27搭載機狙う攻撃キット発見",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608536?source=rss",
      "publishedAt": "2027-01-02T03:46:41.000Z",
      "xQuery": "iOS 27搭載機狙う攻撃キット発見"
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
