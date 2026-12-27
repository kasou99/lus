window.LUS_X_NEWS = {
  "updatedAt": "2026-12-27T13:08:22.994Z",
  "items": [
    {
      "time": "20:55",
      "title": "北海道6棟火災 住民「ショック」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607831?source=rss",
      "publishedAt": "2026-12-27T11:55:43.000Z",
      "xQuery": "北海道6棟火災 住民「ショック」"
    },
    {
      "time": "20:37",
      "title": "イスラエルでデモ 暴徒100人逮捕",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607829?source=rss",
      "publishedAt": "2026-12-27T11:37:32.000Z",
      "xQuery": "イスラエルでデモ 暴徒100人逮捕"
    },
    {
      "time": "20:04",
      "title": "東国原氏が当選確実 宮崎県知事選",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607825?source=rss",
      "publishedAt": "2026-12-27T11:04:23.000Z",
      "xQuery": "東国原氏が当選確実 宮崎県知事選"
    },
    {
      "time": "17:55",
      "title": "冬は要注意 侮れないドライアイ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607807?source=rss",
      "publishedAt": "2026-12-27T08:55:38.000Z",
      "xQuery": "冬は要注意 侮れないドライアイ"
    },
    {
      "time": "20:09",
      "title": "2027年は「未年」 睡眠グッズ続々",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607821?source=rss",
      "publishedAt": "2026-12-27T11:09:25.000Z",
      "xQuery": "2027年は「未年」 睡眠グッズ続々"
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
