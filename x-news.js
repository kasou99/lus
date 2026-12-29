window.LUS_X_NEWS = {
  "updatedAt": "2026-12-29T02:49:21.185Z",
  "items": [
    {
      "time": "10:47",
      "title": "国際法違反との批判 米大統領反発",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608017?source=rss",
      "publishedAt": "2026-12-29T01:47:18.000Z",
      "xQuery": "国際法違反との批判 米大統領反発"
    },
    {
      "time": "09:06",
      "title": "爆発音 現地邦人語るキューバ攻撃",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608009?source=rss",
      "publishedAt": "2026-12-29T00:06:15.000Z",
      "xQuery": "爆発音 現地邦人語るキューバ攻撃"
    },
    {
      "time": "10:20",
      "title": "元日から寒波襲来 厳しい寒さ続く",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608016?source=rss",
      "publishedAt": "2026-12-29T01:20:31.000Z",
      "xQuery": "元日から寒波襲来 厳しい寒さ続く"
    },
    {
      "time": "11:12",
      "title": "食品値上げ 来年1-4月に4919品目",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608022?source=rss",
      "publishedAt": "2026-12-29T02:12:01.000Z",
      "xQuery": "食品値上げ 来年1-4月に4919品目"
    },
    {
      "time": "09:14",
      "title": "マイナポータル1/4朝まで全て停止",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608010?source=rss",
      "publishedAt": "2026-12-29T00:14:17.000Z",
      "xQuery": "マイナポータル1/4朝まで全て停止"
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
