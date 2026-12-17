window.LUS_X_NEWS = {
  "updatedAt": "2026-12-17T22:34:53.549Z",
  "items": [
    {
      "time": "07:20",
      "title": "2027年度予算案 140兆円超見込み",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606631?source=rss",
      "publishedAt": "2026-12-17T22:20:40.000Z",
      "xQuery": "2027年度予算案 140兆円超見込み"
    },
    {
      "time": "22:46",
      "title": "ECBが0.25%利上げ決定 今年3回目",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606618?source=rss",
      "publishedAt": "2026-12-17T13:46:01.000Z",
      "xQuery": "ECBが0.25%利上げ決定 今年3回目"
    },
    {
      "time": "07:05",
      "title": "米議会 圧倒的多数で拒否権を覆す",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606629?source=rss",
      "publishedAt": "2026-12-17T22:05:35.000Z",
      "xQuery": "米議会 圧倒的多数で拒否権を覆す"
    },
    {
      "time": "06:30",
      "title": "死亡の3尉「生きて帰る」とメモ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606626?source=rss",
      "publishedAt": "2026-12-17T21:30:00.000Z",
      "xQuery": "死亡の3尉「生きて帰る」とメモ"
    },
    {
      "time": "21:19",
      "title": "ゴンドラ3人死亡 ワイヤ切れたか",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606611?source=rss",
      "publishedAt": "2026-12-17T12:19:19.000Z",
      "xQuery": "ゴンドラ3人死亡 ワイヤ切れたか"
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
