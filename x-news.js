window.LUS_X_NEWS = {
  "updatedAt": "2026-12-21T03:13:42.735Z",
  "items": [
    {
      "time": "10:07",
      "title": "私的訓練 平然と仲間に向けた銃口",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607033?source=rss",
      "publishedAt": "2026-12-21T01:07:50.000Z",
      "xQuery": "私的訓練 平然と仲間に向けた銃口"
    },
    {
      "time": "10:06",
      "title": "中学部活の地域展開 休日実施1割",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607032?source=rss",
      "publishedAt": "2026-12-21T01:06:09.000Z",
      "xQuery": "中学部活の地域展開 休日実施1割"
    },
    {
      "time": "09:49",
      "title": "小沢一郎氏系の新党 他党冷ややか",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607031?source=rss",
      "publishedAt": "2026-12-21T00:49:19.000Z",
      "xQuery": "小沢一郎氏系の新党 他党冷ややか"
    },
    {
      "time": "10:47",
      "title": "イランでもGTA6禁止 規制の動き",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607039?source=rss",
      "publishedAt": "2026-12-21T01:47:04.000Z",
      "xQuery": "イランでもGTA6禁止 規制の動き"
    },
    {
      "time": "08:34",
      "title": "約70年前に精子を提供 92歳の訴え",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607021?source=rss",
      "publishedAt": "2026-12-20T23:34:13.000Z",
      "xQuery": "約70年前に精子を提供 92歳の訴え"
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
