window.LUS_X_NEWS = {
  "updatedAt": "2026-12-12T17:09:57.469Z",
  "items": [
    {
      "time": "22:23",
      "title": "セルビア爆発7人死亡1300人超負傷",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606017?source=rss",
      "publishedAt": "2026-12-12T13:23:59.000Z",
      "xQuery": "セルビア爆発7人死亡1300人超負傷"
    },
    {
      "time": "21:42",
      "title": "日産婦学会 内密出産の法制化要望",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606010?source=rss",
      "publishedAt": "2026-12-12T12:42:37.000Z",
      "xQuery": "日産婦学会 内密出産の法制化要望"
    },
    {
      "time": "00:06",
      "title": "女性死亡 室内に血付いた包丁3本",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606028?source=rss",
      "publishedAt": "2026-12-12T15:06:59.000Z",
      "xQuery": "女性死亡 室内に血付いた包丁3本"
    },
    {
      "time": "22:56",
      "title": "117年稼働 世界遺産クレーン停止",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606023?source=rss",
      "publishedAt": "2026-12-12T13:56:13.000Z",
      "xQuery": "117年稼働 世界遺産クレーン停止"
    },
    {
      "time": "22:48",
      "title": "パンチくん IKEA日本公式Xが追悼",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606022?source=rss",
      "publishedAt": "2026-12-12T13:48:57.000Z",
      "xQuery": "パンチくん IKEA日本公式Xが追悼"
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
