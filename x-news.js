window.LUS_X_NEWS = {
  "updatedAt": "2026-12-27T22:35:32.831Z",
  "items": [
    {
      "time": "07:07",
      "title": "積雪や凍結 30日にかけ道路影響大",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607858?source=rss",
      "publishedAt": "2026-12-27T22:07:30.000Z",
      "xQuery": "積雪や凍結 30日にかけ道路影響大"
    },
    {
      "time": "22:41",
      "title": "三井住友FG 印大手銀の買収検討",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607844?source=rss",
      "publishedAt": "2026-12-27T13:41:55.000Z",
      "xQuery": "三井住友FG 印大手銀の買収検討"
    },
    {
      "time": "22:43",
      "title": "東国原氏勝利「どげんかせんと」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607846?source=rss",
      "publishedAt": "2026-12-27T13:43:11.000Z",
      "xQuery": "東国原氏勝利「どげんかせんと」"
    },
    {
      "time": "06:18",
      "title": "新潟で3歳死亡 説明会は紛糾5時間",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607855?source=rss",
      "publishedAt": "2026-12-27T21:18:31.000Z",
      "xQuery": "新潟で3歳死亡 説明会は紛糾5時間"
    },
    {
      "time": "06:42",
      "title": "ため池で小1男子死亡 溺れたか",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607857?source=rss",
      "publishedAt": "2026-12-27T21:42:13.000Z",
      "xQuery": "ため池で小1男子死亡 溺れたか"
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
