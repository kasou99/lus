window.LUS_X_NEWS = {
  "updatedAt": "2026-12-30T01:38:49.328Z",
  "items": [
    {
      "time": "09:53",
      "title": "米国民58%キューバ攻撃反対 米紙",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608134?source=rss",
      "publishedAt": "2026-12-30T00:53:50.000Z",
      "xQuery": "米国民58%キューバ攻撃反対 米紙"
    },
    {
      "time": "08:51",
      "title": "AI時代のサイバー攻撃 どう備える",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608122?source=rss",
      "publishedAt": "2026-12-29T23:51:16.000Z",
      "xQuery": "AI時代のサイバー攻撃 どう備える"
    },
    {
      "time": "08:40",
      "title": "刃物持った男を警官制圧 男は死亡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608123?source=rss",
      "publishedAt": "2026-12-29T23:40:52.000Z",
      "xQuery": "刃物持った男を警官制圧 男は死亡"
    },
    {
      "time": "09:38",
      "title": "世論ゆがめる? スマホ農場の実態",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608132?source=rss",
      "publishedAt": "2026-12-30T00:38:03.000Z",
      "xQuery": "世論ゆがめる? スマホ農場の実態"
    },
    {
      "time": "09:56",
      "title": "大みそかに刑務所出る 期待と不安",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608135?source=rss",
      "publishedAt": "2026-12-30T00:56:00.000Z",
      "xQuery": "大みそかに刑務所出る 期待と不安"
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
