window.LUS_X_NEWS = {
  "updatedAt": "2026-12-17T05:35:35.002Z",
  "items": [
    {
      "time": "11:29",
      "title": "陸尉死亡 暴行にスタンガン使用か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606536?source=rss",
      "publishedAt": "2026-12-17T02:29:11.000Z",
      "xQuery": "陸尉死亡 暴行にスタンガン使用か"
    },
    {
      "time": "14:20",
      "title": "愛媛沖墜落機の3人救出 心肺停止",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606562?source=rss",
      "publishedAt": "2026-12-17T05:20:57.000Z",
      "xQuery": "愛媛沖墜落機の3人救出 心肺停止"
    },
    {
      "time": "13:24",
      "title": "工事現場でゴンドラ落下 3人死亡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606558?source=rss",
      "publishedAt": "2026-12-17T04:24:52.000Z",
      "xQuery": "工事現場でゴンドラ落下 3人死亡"
    },
    {
      "time": "12:45",
      "title": "食料品の消費減税 飲食店に影響は",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606551?source=rss",
      "publishedAt": "2026-12-17T03:45:17.000Z",
      "xQuery": "食料品の消費減税 飲食店に影響は"
    },
    {
      "time": "12:11",
      "title": "雨水使ったフォー 味に深みとの声",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606545?source=rss",
      "publishedAt": "2026-12-17T03:11:37.000Z",
      "xQuery": "雨水使ったフォー 味に深みとの声"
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
