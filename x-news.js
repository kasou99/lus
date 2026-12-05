window.LUS_X_NEWS = {
  "updatedAt": "2026-12-05T16:35:40.032Z",
  "items": [
    {
      "time": "21:39",
      "title": "大型クロマグロ漁獲枠 25%増決定",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605174?source=rss",
      "publishedAt": "2026-12-05T12:39:32.000Z",
      "xQuery": "大型クロマグロ漁獲枠 25%増決定"
    },
    {
      "time": "21:40",
      "title": "裏金議員 パーティー再開が相次ぐ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605175?source=rss",
      "publishedAt": "2026-12-05T12:40:55.000Z",
      "xQuery": "裏金議員 パーティー再開が相次ぐ"
    },
    {
      "time": "22:43",
      "title": "ドクさん 胎児性水俣病患者と対談",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605182?source=rss",
      "publishedAt": "2026-12-05T13:43:04.000Z",
      "xQuery": "ドクさん 胎児性水俣病患者と対談"
    },
    {
      "time": "23:09",
      "title": "ウ侵攻で露兵60万人超死亡 英推計",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605184?source=rss",
      "publishedAt": "2026-12-05T14:09:34.000Z",
      "xQuery": "ウ侵攻で露兵60万人超死亡 英推計"
    },
    {
      "time": "22:37",
      "title": "へたれガンダム度々受難 守る人々",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605181?source=rss",
      "publishedAt": "2026-12-05T13:37:40.000Z",
      "xQuery": "へたれガンダム度々受難 守る人々"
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
