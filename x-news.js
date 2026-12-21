window.LUS_X_NEWS = {
  "updatedAt": "2026-12-21T12:38:19.263Z",
  "items": [
    {
      "time": "20:41",
      "title": "防衛相への報告メール 内容判明",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607097?source=rss",
      "publishedAt": "2026-12-21T11:41:10.000Z",
      "xQuery": "防衛相への報告メール 内容判明"
    },
    {
      "time": "18:03",
      "title": "高い性能 原潜導入の検討急ぐ政府",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607075?source=rss",
      "publishedAt": "2026-12-21T09:03:14.000Z",
      "xQuery": "高い性能 原潜導入の検討急ぐ政府"
    },
    {
      "time": "19:28",
      "title": "内閣支持率初めて6割下回る FNN",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607093?source=rss",
      "publishedAt": "2026-12-21T10:28:25.000Z",
      "xQuery": "内閣支持率初めて6割下回る FNN"
    },
    {
      "time": "20:03",
      "title": "発達特性の子らポンコツ 市議発言",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607096?source=rss",
      "publishedAt": "2026-12-21T11:03:25.000Z",
      "xQuery": "発達特性の子らポンコツ 市議発言"
    },
    {
      "time": "21:04",
      "title": "宿泊予約サイト使い到着「閉館」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607100?source=rss",
      "publishedAt": "2026-12-21T12:04:39.000Z",
      "xQuery": "宿泊予約サイト使い到着「閉館」"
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
