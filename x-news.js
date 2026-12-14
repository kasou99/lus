window.LUS_X_NEWS = {
  "updatedAt": "2026-12-14T12:20:25.449Z",
  "items": [
    {
      "time": "19:58",
      "title": "消費減税の財源 確保可能と財務相",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606247?source=rss",
      "publishedAt": "2026-12-14T10:58:10.000Z",
      "xQuery": "消費減税の財源 確保可能と財務相"
    },
    {
      "time": "21:14",
      "title": "タマホームに報告徴求命令 金融庁",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606254?source=rss",
      "publishedAt": "2026-12-14T12:14:06.000Z",
      "xQuery": "タマホームに報告徴求命令 金融庁"
    },
    {
      "time": "20:58",
      "title": "3尉死亡「格闘イベ」と大臣に報告",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606251?source=rss",
      "publishedAt": "2026-12-14T11:58:06.000Z",
      "xQuery": "3尉死亡「格闘イベ」と大臣に報告"
    },
    {
      "time": "19:16",
      "title": "6億円の海自ドローン 訓練中沈没",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606243?source=rss",
      "publishedAt": "2026-12-14T10:16:17.000Z",
      "xQuery": "6億円の海自ドローン 訓練中沈没"
    },
    {
      "time": "19:08",
      "title": "虐待相次ぎ1人死亡 代表がおわび",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606242?source=rss",
      "publishedAt": "2026-12-14T10:08:10.000Z",
      "xQuery": "虐待相次ぎ1人死亡 代表がおわび"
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
