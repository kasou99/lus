window.LUS_X_NEWS = {
  "updatedAt": "2026-12-16T01:37:56.861Z",
  "items": [
    {
      "time": "10:29",
      "title": "東京都心で20日降雪の可能性 注意",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606414?source=rss",
      "publishedAt": "2026-12-16T01:29:59.000Z",
      "xQuery": "東京都心で20日降雪の可能性 注意"
    },
    {
      "time": "10:10",
      "title": "G20成果文書 AI規制に踏み込まず",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606412?source=rss",
      "publishedAt": "2026-12-16T01:10:43.000Z",
      "xQuery": "G20成果文書 AI規制に踏み込まず"
    },
    {
      "time": "09:28",
      "title": "原潜の結論速やかに 安保戦略原案",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606407?source=rss",
      "publishedAt": "2026-12-16T00:28:04.000Z",
      "xQuery": "原潜の結論速やかに 安保戦略原案"
    },
    {
      "time": "10:18",
      "title": "中小企業税優遇 年3千億円削減へ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606413?source=rss",
      "publishedAt": "2026-12-16T01:18:13.000Z",
      "xQuery": "中小企業税優遇 年3千億円削減へ"
    },
    {
      "time": "08:26",
      "title": "都営バス5本連続で満員通過 課題",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606402?source=rss",
      "publishedAt": "2026-12-15T23:26:02.000Z",
      "xQuery": "都営バス5本連続で満員通過 課題"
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
