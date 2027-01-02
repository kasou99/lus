window.LUS_X_NEWS = {
  "updatedAt": "2027-01-02T10:09:05.828Z",
  "items": [
    {
      "time": "18:58",
      "title": "大雪予報 全国の鉄道フライト情報",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608599?source=rss",
      "publishedAt": "2027-01-02T09:58:52.000Z",
      "xQuery": "大雪予報 全国の鉄道フライト情報"
    },
    {
      "time": "16:45",
      "title": "首相 イラン巡り「重大な関心」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608578?source=rss",
      "publishedAt": "2027-01-02T07:45:35.000Z",
      "xQuery": "首相 イラン巡り「重大な関心」"
    },
    {
      "time": "18:31",
      "title": "雪スタック車両けん引時事故 死亡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608589?source=rss",
      "publishedAt": "2027-01-02T09:31:44.000Z",
      "xQuery": "雪スタック車両けん引時事故 死亡"
    },
    {
      "time": "18:29",
      "title": "静岡2歳死亡 首絞められ窒息死か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608595?source=rss",
      "publishedAt": "2027-01-02T09:29:24.000Z",
      "xQuery": "静岡2歳死亡 首絞められ窒息死か"
    },
    {
      "time": "18:25",
      "title": "「ポチ袋」に需要 広がる使い道",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608596?source=rss",
      "publishedAt": "2027-01-02T09:25:15.000Z",
      "xQuery": "「ポチ袋」に需要 広がる使い道"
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
