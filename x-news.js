window.LUS_X_NEWS = {
  "updatedAt": "2026-12-15T15:13:16.938Z",
  "items": [
    {
      "time": "22:36",
      "title": "3尉死亡 陸自トップが対応を釈明",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606376?source=rss",
      "publishedAt": "2026-12-15T13:36:03.000Z",
      "xQuery": "3尉死亡 陸自トップが対応を釈明"
    },
    {
      "time": "23:29",
      "title": "G20初日 異例の「フルオープン」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606382?source=rss",
      "publishedAt": "2026-12-15T14:29:17.000Z",
      "xQuery": "G20初日 異例の「フルオープン」"
    },
    {
      "time": "23:57",
      "title": "就航わずか3年 トキエア経営破綻",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606384?source=rss",
      "publishedAt": "2026-12-15T14:57:19.000Z",
      "xQuery": "就航わずか3年 トキエア経営破綻"
    },
    {
      "time": "21:09",
      "title": "蓮池透さん死去 家族会元事務局長",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606363?source=rss",
      "publishedAt": "2026-12-15T12:09:17.000Z",
      "xQuery": "蓮池透さん死去 家族会元事務局長"
    },
    {
      "time": "23:07",
      "title": "雪で滑り約300m滑落か 27歳が死亡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606379?source=rss",
      "publishedAt": "2026-12-15T14:07:39.000Z",
      "xQuery": "雪で滑り約300m滑落か 27歳が死亡"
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
