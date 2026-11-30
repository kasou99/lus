window.LUS_X_NEWS = {
  "updatedAt": "2026-11-30T06:28:40.814Z",
  "items": [
    {
      "time": "13:52",
      "title": "皇族の「定年」に言及 識者の見解",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604543?source=rss",
      "publishedAt": "2026-11-30T04:52:22.000Z",
      "xQuery": "皇族の「定年」に言及 識者の見解"
    },
    {
      "time": "14:15",
      "title": "日中関係「改善すべき」45% 毎日",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604544?source=rss",
      "publishedAt": "2026-11-30T05:15:03.000Z",
      "xQuery": "日中関係「改善すべき」45% 毎日"
    },
    {
      "time": "13:55",
      "title": "韓国の少子化 急回復の一方問題も",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604533?source=rss",
      "publishedAt": "2026-11-30T04:55:03.000Z",
      "xQuery": "韓国の少子化 急回復の一方問題も"
    },
    {
      "time": "14:31",
      "title": "横断歩道で夫婦はねられる 夫死亡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604548?source=rss",
      "publishedAt": "2026-11-30T05:31:33.000Z",
      "xQuery": "横断歩道で夫婦はねられる 夫死亡"
    },
    {
      "time": "12:45",
      "title": "ベビーカー押す女性 事故で重体か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604537?source=rss",
      "publishedAt": "2026-11-30T03:45:44.000Z",
      "xQuery": "ベビーカー押す女性 事故で重体か"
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
