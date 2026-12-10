window.LUS_X_NEWS = {
  "updatedAt": "2026-12-10T05:15:08.456Z",
  "items": [
    {
      "time": "12:28",
      "title": "宮崎県知事選告示 3人が立候補",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605696?source=rss",
      "publishedAt": "2026-12-10T03:28:12.000Z",
      "xQuery": "宮崎県知事選告示 3人が立候補"
    },
    {
      "time": "14:03",
      "title": "支援「480万円の壁」なぜ不公平感",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605706?source=rss",
      "publishedAt": "2026-12-10T05:03:45.000Z",
      "xQuery": "支援「480万円の壁」なぜ不公平感"
    },
    {
      "time": "11:54",
      "title": "スギ薬局の課長が死亡 労災認定",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605690?source=rss",
      "publishedAt": "2026-12-10T02:54:48.000Z",
      "xQuery": "スギ薬局の課長が死亡 労災認定"
    },
    {
      "time": "12:41",
      "title": "国家公務員にボーナス 平均78万円",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605697?source=rss",
      "publishedAt": "2026-12-10T03:41:23.000Z",
      "xQuery": "国家公務員にボーナス 平均78万円"
    },
    {
      "time": "13:51",
      "title": "K-POPハマる若者 背景に韓国政策",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605704?source=rss",
      "publishedAt": "2026-12-10T04:51:33.000Z",
      "xQuery": "K-POPハマる若者 背景に韓国政策"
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
