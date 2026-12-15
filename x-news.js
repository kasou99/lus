window.LUS_X_NEWS = {
  "updatedAt": "2026-12-15T04:15:57.124Z",
  "items": [
    {
      "time": "12:56",
      "title": "多摩動物公園 オオカミ1頭が脱走",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606317?source=rss",
      "publishedAt": "2026-12-15T03:56:14.000Z",
      "xQuery": "多摩動物公園 オオカミ1頭が脱走"
    },
    {
      "time": "10:58",
      "title": "情報共有 文民統制に課題と防衛相",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606297?source=rss",
      "publishedAt": "2026-12-15T01:58:39.000Z",
      "xQuery": "情報共有 文民統制に課題と防衛相"
    },
    {
      "time": "11:22",
      "title": "内閣府の車暴走 運転手を書類送検",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606305?source=rss",
      "publishedAt": "2026-12-15T02:22:40.000Z",
      "xQuery": "内閣府の車暴走 運転手を書類送検"
    },
    {
      "time": "11:49",
      "title": "イタリア産生ハム 輸入条件で合意",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606312?source=rss",
      "publishedAt": "2026-12-15T02:49:40.000Z",
      "xQuery": "イタリア産生ハム 輸入条件で合意"
    },
    {
      "time": "12:25",
      "title": "バフェット氏が従業員に遺産 報道",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606315?source=rss",
      "publishedAt": "2026-12-15T03:25:04.000Z",
      "xQuery": "バフェット氏が従業員に遺産 報道"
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
