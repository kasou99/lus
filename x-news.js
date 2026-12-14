window.LUS_X_NEWS = {
  "updatedAt": "2026-12-14T05:15:47.702Z",
  "items": [
    {
      "time": "14:08",
      "title": "今年の漢字は「嵐」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606196?source=rss",
      "publishedAt": "2026-12-14T05:08:14.000Z",
      "xQuery": "今年の漢字は「嵐」"
    },
    {
      "time": "13:40",
      "title": "非核三原則の例外明記 見送り検討",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606192?source=rss",
      "publishedAt": "2026-12-14T04:40:29.000Z",
      "xQuery": "非核三原則の例外明記 見送り検討"
    },
    {
      "time": "13:48",
      "title": "墜落の小型機 引き揚げめど立たず",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606194?source=rss",
      "publishedAt": "2026-12-14T04:48:38.000Z",
      "xQuery": "墜落の小型機 引き揚げめど立たず"
    },
    {
      "time": "13:39",
      "title": "中国北西部でM5.8地震 39人死亡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606193?source=rss",
      "publishedAt": "2026-12-14T04:39:41.000Z",
      "xQuery": "中国北西部でM5.8地震 39人死亡"
    },
    {
      "time": "11:46",
      "title": "Microsoft Azure障害 日本も影響",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606176?source=rss",
      "publishedAt": "2026-12-14T02:46:25.000Z",
      "xQuery": "Microsoft Azure障害 日本も影響"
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
