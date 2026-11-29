window.LUS_X_NEWS = {
  "updatedAt": "2026-11-29T04:35:37.124Z",
  "items": [
    {
      "time": "12:25",
      "title": "中国 台湾選挙の結果受けて声明",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604392?source=rss",
      "publishedAt": "2026-11-29T03:25:56.000Z",
      "xQuery": "中国 台湾選挙の結果受けて声明"
    },
    {
      "time": "12:49",
      "title": "住宅で出火し1人死亡1人重体 札幌",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604393?source=rss",
      "publishedAt": "2026-11-29T03:49:52.000Z",
      "xQuery": "住宅で出火し1人死亡1人重体 札幌"
    },
    {
      "time": "11:44",
      "title": "挙式1カ月前の夫殺され 妻の怒り",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604387?source=rss",
      "publishedAt": "2026-11-29T02:44:08.000Z",
      "xQuery": "挙式1カ月前の夫殺され 妻の怒り"
    },
    {
      "time": "10:52",
      "title": "小2から株式投資 金融教育に関心",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604380?source=rss",
      "publishedAt": "2026-11-29T01:52:18.000Z",
      "xQuery": "小2から株式投資 金融教育に関心"
    },
    {
      "time": "12:13",
      "title": "中国のぽっちゃりヒョウ 減量中止",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604390?source=rss",
      "publishedAt": "2026-11-29T03:13:14.000Z",
      "xQuery": "中国のぽっちゃりヒョウ 減量中止"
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
