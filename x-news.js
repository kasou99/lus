window.LUS_X_NEWS = {
  "updatedAt": "2026-12-16T07:11:36.123Z",
  "items": [
    {
      "time": "15:14",
      "title": "EV車の重さに応じ税負担増 方針",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606446?source=rss",
      "publishedAt": "2026-12-16T06:14:27.000Z",
      "xQuery": "EV車の重さに応じ税負担増 方針"
    },
    {
      "time": "15:33",
      "title": "台風25号での千葉県停電 全て解消",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606450?source=rss",
      "publishedAt": "2026-12-16T06:33:48.000Z",
      "xQuery": "台風25号での千葉県停電 全て解消"
    },
    {
      "time": "14:49",
      "title": "別の「私的訓練」の様子 密着取材",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606441?source=rss",
      "publishedAt": "2026-12-16T05:49:34.000Z",
      "xQuery": "別の「私的訓練」の様子 密着取材"
    },
    {
      "time": "15:41",
      "title": "シェアハウスに赤ちゃん遺体 捜査",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606451?source=rss",
      "publishedAt": "2026-12-16T06:41:41.000Z",
      "xQuery": "シェアハウスに赤ちゃん遺体 捜査"
    },
    {
      "time": "15:26",
      "title": "LUUPに追突され重傷 男性憤り",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606447?source=rss",
      "publishedAt": "2026-12-16T06:26:50.000Z",
      "xQuery": "LUUPに追突され重傷 男性憤り"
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
