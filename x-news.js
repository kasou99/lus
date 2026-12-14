window.LUS_X_NEWS = {
  "updatedAt": "2026-12-14T01:20:20.069Z",
  "items": [
    {
      "time": "09:39",
      "title": "大企業製造業 景況感35年ぶり水準",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606160?source=rss",
      "publishedAt": "2026-12-14T00:39:10.000Z",
      "xQuery": "大企業製造業 景況感35年ぶり水準"
    },
    {
      "time": "07:51",
      "title": "米イスラエル 来週にも首脳会談か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606150?source=rss",
      "publishedAt": "2026-12-13T22:51:19.000Z",
      "xQuery": "米イスラエル 来週にも首脳会談か"
    },
    {
      "time": "08:46",
      "title": "財源説明「十分でない」8割 ANN",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606156?source=rss",
      "publishedAt": "2026-12-13T23:46:58.000Z",
      "xQuery": "財源説明「十分でない」8割 ANN"
    },
    {
      "time": "08:17",
      "title": "孤独死懸念 高齢者入居拒否相次ぐ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606153?source=rss",
      "publishedAt": "2026-12-13T23:17:13.000Z",
      "xQuery": "孤独死懸念 高齢者入居拒否相次ぐ"
    },
    {
      "time": "10:04",
      "title": "ボーナス受け取って退職 どう防ぐ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606165?source=rss",
      "publishedAt": "2026-12-14T01:04:58.000Z",
      "xQuery": "ボーナス受け取って退職 どう防ぐ"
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
