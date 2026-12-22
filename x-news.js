window.LUS_X_NEWS = {
  "updatedAt": "2026-12-22T05:35:55.117Z",
  "items": [
    {
      "time": "11:40",
      "title": "今週末は本格的な寒さに注意",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607161?source=rss",
      "publishedAt": "2026-12-22T02:40:58.000Z",
      "xQuery": "今週末は本格的な寒さに注意"
    },
    {
      "time": "13:27",
      "title": "23日 こぐま座流星群の活動極大",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607177?source=rss",
      "publishedAt": "2026-12-22T04:27:05.000Z",
      "xQuery": "23日 こぐま座流星群の活動極大"
    },
    {
      "time": "13:15",
      "title": "冬の海釣り中の事故 命失う要因は",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607164?source=rss",
      "publishedAt": "2026-12-22T04:15:19.000Z",
      "xQuery": "冬の海釣り中の事故 命失う要因は"
    },
    {
      "time": "11:46",
      "title": "マイナポータルに不正アクセス",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607163?source=rss",
      "publishedAt": "2026-12-22T02:46:26.000Z",
      "xQuery": "マイナポータルに不正アクセス"
    },
    {
      "time": "13:50",
      "title": "1/3新横浜行き最終のぞみ追加運転",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607179?source=rss",
      "publishedAt": "2026-12-22T04:50:41.000Z",
      "xQuery": "1/3新横浜行き最終のぞみ追加運転"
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
