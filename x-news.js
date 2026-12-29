window.LUS_X_NEWS = {
  "updatedAt": "2026-12-29T05:41:05.022Z",
  "items": [
    {
      "time": "12:24",
      "title": "米のキューバ攻撃 夜間の奇襲作戦",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608028?source=rss",
      "publishedAt": "2026-12-29T03:24:49.000Z",
      "xQuery": "米のキューバ攻撃 夜間の奇襲作戦"
    },
    {
      "time": "12:23",
      "title": "韓国機事故2年 政府と遺族に溝",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608027?source=rss",
      "publishedAt": "2026-12-29T03:23:03.000Z",
      "xQuery": "韓国機事故2年 政府と遺族に溝"
    },
    {
      "time": "13:56",
      "title": "堺市夫婦殺害 江東恒死刑囚が病死",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608034?source=rss",
      "publishedAt": "2026-12-29T04:56:56.000Z",
      "xQuery": "堺市夫婦殺害 江東恒死刑囚が病死"
    },
    {
      "time": "08:28",
      "title": "古いiOSを狙う攻撃 広がる背景",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608004?source=rss",
      "publishedAt": "2026-12-28T23:28:18.000Z",
      "xQuery": "古いiOSを狙う攻撃 広がる背景"
    },
    {
      "time": "12:09",
      "title": "店頭から水族館に ホテイウオ人気",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608026?source=rss",
      "publishedAt": "2026-12-29T03:09:39.000Z",
      "xQuery": "店頭から水族館に ホテイウオ人気"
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
