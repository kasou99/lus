window.LUS_X_NEWS = {
  "updatedAt": "2026-12-13T07:36:56.962Z",
  "items": [
    {
      "time": "15:44",
      "title": "南京事件式典 演説で日本批判が増",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606087?source=rss",
      "publishedAt": "2026-12-13T06:44:49.000Z",
      "xQuery": "南京事件式典 演説で日本批判が増"
    },
    {
      "time": "15:00",
      "title": "ふたご座流星群 14日夜に極大",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606083?source=rss",
      "publishedAt": "2026-12-13T06:00:46.000Z",
      "xQuery": "ふたご座流星群 14日夜に極大"
    },
    {
      "time": "14:08",
      "title": "6人搬送 運転手らアルコール検出",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606076?source=rss",
      "publishedAt": "2026-12-13T05:08:49.000Z",
      "xQuery": "6人搬送 運転手らアルコール検出"
    },
    {
      "time": "14:10",
      "title": "肉12800円→2250円 訳は賞味期限",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606078?source=rss",
      "publishedAt": "2026-12-13T05:10:40.000Z",
      "xQuery": "肉12800円→2250円 訳は賞味期限"
    },
    {
      "time": "15:07",
      "title": "俵さん SNSで素敵なことシェアを",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606084?source=rss",
      "publishedAt": "2026-12-13T06:07:12.000Z",
      "xQuery": "俵さん SNSで素敵なことシェアを"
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
