window.LUS_X_NEWS = {
  "updatedAt": "2026-12-26T03:11:35.913Z",
  "items": [
    {
      "time": "11:59",
      "title": "日本海側中心に平地でも大雪 警戒",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607655?source=rss",
      "publishedAt": "2026-12-26T02:59:13.000Z",
      "xQuery": "日本海側中心に平地でも大雪 警戒"
    },
    {
      "time": "10:36",
      "title": "光と音 視覚障害者の新スポーツ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607646?source=rss",
      "publishedAt": "2026-12-26T01:36:17.000Z",
      "xQuery": "光と音 視覚障害者の新スポーツ"
    },
    {
      "time": "09:39",
      "title": "マイナ漏えいか 利用者「怖い」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607641?source=rss",
      "publishedAt": "2026-12-26T00:39:43.000Z",
      "xQuery": "マイナ漏えいか 利用者「怖い」"
    },
    {
      "time": "09:12",
      "title": "フィンランド 露のミサイル撃墜か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607639?source=rss",
      "publishedAt": "2026-12-26T00:12:00.000Z",
      "xQuery": "フィンランド 露のミサイル撃墜か"
    },
    {
      "time": "11:46",
      "title": "餅が喉に詰まったら やるべきこと",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607654?source=rss",
      "publishedAt": "2026-12-26T02:46:39.000Z",
      "xQuery": "餅が喉に詰まったら やるべきこと"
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
