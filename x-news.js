window.LUS_X_NEWS = {
  "updatedAt": "2026-12-10T11:12:38.265Z",
  "items": [
    {
      "time": "19:06",
      "title": "北 10日も2発以上ミサイル発射か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605749?source=rss",
      "publishedAt": "2026-12-10T10:06:47.000Z",
      "xQuery": "北 10日も2発以上ミサイル発射か"
    },
    {
      "time": "17:02",
      "title": "デジタルユーロ導入へEU政治合意",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605728?source=rss",
      "publishedAt": "2026-12-10T08:02:13.000Z",
      "xQuery": "デジタルユーロ導入へEU政治合意"
    },
    {
      "time": "19:46",
      "title": "北九州中3殺傷2年 遺族がコメント",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605752?source=rss",
      "publishedAt": "2026-12-10T10:46:46.000Z",
      "xQuery": "北九州中3殺傷2年 遺族がコメント"
    },
    {
      "time": "19:54",
      "title": "青森の高3行方不明 母親が心境",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605753?source=rss",
      "publishedAt": "2026-12-10T10:54:42.000Z",
      "xQuery": "青森の高3行方不明 母親が心境"
    },
    {
      "time": "18:23",
      "title": "ホンダ N-BOXなど1万台リコール",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605744?source=rss",
      "publishedAt": "2026-12-10T09:23:53.000Z",
      "xQuery": "ホンダ N-BOXなど1万台リコール"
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
