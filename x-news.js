window.LUS_X_NEWS = {
  "updatedAt": "2026-12-03T05:43:56.321Z",
  "items": [
    {
      "time": "13:40",
      "title": "9条巡り自民「国防規定を明確に」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604910?source=rss",
      "publishedAt": "2026-12-03T04:40:18.000Z",
      "xQuery": "9条巡り自民「国防規定を明確に」"
    },
    {
      "time": "12:45",
      "title": "ルフィ事件で死刑求刑 判決の焦点",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604898?source=rss",
      "publishedAt": "2026-12-03T03:45:20.000Z",
      "xQuery": "ルフィ事件で死刑求刑 判決の焦点"
    },
    {
      "time": "14:22",
      "title": "ロシア 北朝鮮との関係悪化を否定",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604917?source=rss",
      "publishedAt": "2026-12-03T05:22:19.000Z",
      "xQuery": "ロシア 北朝鮮との関係悪化を否定"
    },
    {
      "time": "14:19",
      "title": "フアンCEO NVIDIA離れ寂しかった",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604914?source=rss",
      "publishedAt": "2026-12-03T05:19:49.000Z",
      "xQuery": "フアンCEO NVIDIA離れ寂しかった"
    },
    {
      "time": "12:10",
      "title": "シマノ会長 島野容三さんが死去",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604896?source=rss",
      "publishedAt": "2026-12-03T03:10:31.000Z",
      "xQuery": "シマノ会長 島野容三さんが死去"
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
