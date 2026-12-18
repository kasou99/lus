window.LUS_X_NEWS = {
  "updatedAt": "2026-12-18T14:09:50.169Z",
  "items": [
    {
      "time": "22:08",
      "title": "北海道別海町で5強 津波心配なし",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606743?source=rss",
      "publishedAt": "2026-12-18T13:08:08.000Z",
      "xQuery": "北海道別海町で5強 津波心配なし"
    },
    {
      "time": "22:34",
      "title": "後発地震情報 発表するか精査開始",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606744?source=rss",
      "publishedAt": "2026-12-18T13:34:33.000Z",
      "xQuery": "後発地震情報 発表するか精査開始"
    },
    {
      "time": "21:43",
      "title": "中国がけん制 新安保3文書巡り",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606739?source=rss",
      "publishedAt": "2026-12-18T12:43:40.000Z",
      "xQuery": "中国がけん制 新安保3文書巡り"
    },
    {
      "time": "21:54",
      "title": "住宅ローン軽減策を強化へ 国交相",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606740?source=rss",
      "publishedAt": "2026-12-18T12:54:25.000Z",
      "xQuery": "住宅ローン軽減策を強化へ 国交相"
    },
    {
      "time": "20:46",
      "title": "男性担ぐ竹に車が衝突 転倒し重体",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606732?source=rss",
      "publishedAt": "2026-12-18T11:46:03.000Z",
      "xQuery": "男性担ぐ竹に車が衝突 転倒し重体"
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
