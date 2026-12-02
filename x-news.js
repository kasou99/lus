window.LUS_X_NEWS = {
  "updatedAt": "2026-12-02T08:44:31.510Z",
  "items": [
    {
      "time": "13:37",
      "title": "高市氏 Xに写真「了承得ず」掲載",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604783?source=rss",
      "publishedAt": "2026-12-02T04:37:47.000Z",
      "xQuery": "高市氏 Xに写真「了承得ず」掲載"
    },
    {
      "time": "15:42",
      "title": "北朝鮮で物価が60%上昇 韓国銀行",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604792?source=rss",
      "publishedAt": "2026-12-02T06:42:04.000Z",
      "xQuery": "北朝鮮で物価が60%上昇 韓国銀行"
    },
    {
      "time": "17:08",
      "title": "フォード 独での乗用車生産終了へ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604800?source=rss",
      "publishedAt": "2026-12-02T08:08:10.000Z",
      "xQuery": "フォード 独での乗用車生産終了へ"
    },
    {
      "time": "17:03",
      "title": "傷病者に卑わい発言 救急隊員処分",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604796?source=rss",
      "publishedAt": "2026-12-02T08:03:51.000Z",
      "xQuery": "傷病者に卑わい発言 救急隊員処分"
    },
    {
      "time": "17:31",
      "title": "ローソンで出来たてラーメン 実証",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604804?source=rss",
      "publishedAt": "2026-12-02T08:31:04.000Z",
      "xQuery": "ローソンで出来たてラーメン 実証"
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
