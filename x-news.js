window.LUS_X_NEWS = {
  "updatedAt": "2026-12-10T03:42:46.588Z",
  "items": [
    {
      "time": "10:53",
      "title": "足利事件で無罪 菅家利和さん死去",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605679?source=rss",
      "publishedAt": "2026-12-10T01:53:09.000Z",
      "xQuery": "足利事件で無罪 菅家利和さん死去"
    },
    {
      "time": "11:55",
      "title": "世界EV販売台数 11月は今年最高",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605693?source=rss",
      "publishedAt": "2026-12-10T02:55:31.000Z",
      "xQuery": "世界EV販売台数 11月は今年最高"
    },
    {
      "time": "11:32",
      "title": "巨額汚職で異例の死刑執行 中国",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605684?source=rss",
      "publishedAt": "2026-12-10T02:32:05.000Z",
      "xQuery": "巨額汚職で異例の死刑執行 中国"
    },
    {
      "time": "11:50",
      "title": "死亡の歯科院長 胸1発撃たれたか",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605692?source=rss",
      "publishedAt": "2026-12-10T02:50:24.000Z",
      "xQuery": "死亡の歯科院長 胸1発撃たれたか"
    },
    {
      "time": "11:54",
      "title": "スギ薬局の課長が死亡 労災認定",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605690?source=rss",
      "publishedAt": "2026-12-10T02:54:48.000Z",
      "xQuery": "スギ薬局の課長が死亡 労災認定"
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
