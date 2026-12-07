window.LUS_X_NEWS = {
  "updatedAt": "2026-12-07T08:38:12.280Z",
  "items": [
    {
      "time": "15:54",
      "title": "首相 文科相を罷免する予定はない",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605366?source=rss",
      "publishedAt": "2026-12-07T06:54:39.000Z",
      "xQuery": "首相 文科相を罷免する予定はない"
    },
    {
      "time": "16:16",
      "title": "子のSNS 一律の年齢制限は見送り",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605365?source=rss",
      "publishedAt": "2026-12-07T07:16:53.000Z",
      "xQuery": "子のSNS 一律の年齢制限は見送り"
    },
    {
      "time": "17:26",
      "title": "中国 突き落とし事件「遺憾の意」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605381?source=rss",
      "publishedAt": "2026-12-07T08:26:43.000Z",
      "xQuery": "中国 突き落とし事件「遺憾の意」"
    },
    {
      "time": "15:32",
      "title": "新宿レディースクリニック会 破産",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605363?source=rss",
      "publishedAt": "2026-12-07T06:32:17.000Z",
      "xQuery": "新宿レディースクリニック会 破産"
    },
    {
      "time": "16:56",
      "title": "クマ巡る抗議電話 前橋市職員疲弊",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605378?source=rss",
      "publishedAt": "2026-12-07T07:56:59.000Z",
      "xQuery": "クマ巡る抗議電話 前橋市職員疲弊"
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
