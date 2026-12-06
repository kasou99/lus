window.LUS_X_NEWS = {
  "updatedAt": "2026-12-06T06:17:38.548Z",
  "items": [
    {
      "time": "14:45",
      "title": "九州北部 夜にかけ大雨続く恐れ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605242?source=rss",
      "publishedAt": "2026-12-06T05:45:28.000Z",
      "xQuery": "九州北部 夜にかけ大雨続く恐れ"
    },
    {
      "time": "14:26",
      "title": "国会 消費減税採決へ大詰めの攻防",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605237?source=rss",
      "publishedAt": "2026-12-06T05:26:57.000Z",
      "xQuery": "国会 消費減税採決へ大詰めの攻防"
    },
    {
      "time": "13:07",
      "title": "前橋 防犯カメラに川を泳ぐクマ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605228?source=rss",
      "publishedAt": "2026-12-06T04:07:16.000Z",
      "xQuery": "前橋 防犯カメラに川を泳ぐクマ"
    },
    {
      "time": "14:54",
      "title": "亀有駅近くのマック火事 1人搬送",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605243?source=rss",
      "publishedAt": "2026-12-06T05:54:19.000Z",
      "xQuery": "亀有駅近くのマック火事 1人搬送"
    },
    {
      "time": "13:41",
      "title": "若年層でNISA取り崩す動き なぜ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605234?source=rss",
      "publishedAt": "2026-12-06T04:41:07.000Z",
      "xQuery": "若年層でNISA取り崩す動き なぜ"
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
