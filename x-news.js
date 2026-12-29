window.LUS_X_NEWS = {
  "updatedAt": "2026-12-29T10:10:05.314Z",
  "items": [
    {
      "time": "17:04",
      "title": "元日から警報級の暴風や大雪恐れ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608058?source=rss",
      "publishedAt": "2026-12-29T08:04:58.000Z",
      "xQuery": "元日から警報級の暴風や大雪恐れ"
    },
    {
      "time": "17:07",
      "title": "仮設住宅に骨箱4個 残された夫婦",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608060?source=rss",
      "publishedAt": "2026-12-29T08:07:54.000Z",
      "xQuery": "仮設住宅に骨箱4個 残された夫婦"
    },
    {
      "time": "18:51",
      "title": "新聞販売店火災 5人目の遺体発見",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608071?source=rss",
      "publishedAt": "2026-12-29T09:51:32.000Z",
      "xQuery": "新聞販売店火災 5人目の遺体発見"
    },
    {
      "time": "15:58",
      "title": "江東恒死刑囚が死亡 慢性心不全",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608048?source=rss",
      "publishedAt": "2026-12-29T06:58:59.000Z",
      "xQuery": "江東恒死刑囚が死亡 慢性心不全"
    },
    {
      "time": "18:52",
      "title": "なぜ円安は続く 日本経済の現状",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608074?source=rss",
      "publishedAt": "2026-12-29T09:52:35.000Z",
      "xQuery": "なぜ円安は続く 日本経済の現状"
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
