window.LUS_X_NEWS = {
  "updatedAt": "2026-12-28T03:38:30.615Z",
  "items": [
    {
      "time": "12:16",
      "title": "関文科相 辞任の決意は「昨日」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607897?source=rss",
      "publishedAt": "2026-12-28T03:16:28.000Z",
      "xQuery": "関文科相 辞任の決意は「昨日」"
    },
    {
      "time": "11:54",
      "title": "関文科相辞任 後任に高階恵美子氏",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607894?source=rss",
      "publishedAt": "2026-12-28T02:54:49.000Z",
      "xQuery": "関文科相辞任 後任に高階恵美子氏"
    },
    {
      "time": "10:58",
      "title": "植松死刑囚 11月に3度目再審請求",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607888?source=rss",
      "publishedAt": "2026-12-28T01:58:50.000Z",
      "xQuery": "植松死刑囚 11月に3度目再審請求"
    },
    {
      "time": "10:43",
      "title": "死刑執行 相模原殺傷事件をたどる",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607887?source=rss",
      "publishedAt": "2026-12-28T01:43:14.000Z",
      "xQuery": "死刑執行 相模原殺傷事件をたどる"
    },
    {
      "time": "11:59",
      "title": "30歳 会社辞め妻の海外赴任に同行",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607895?source=rss",
      "publishedAt": "2026-12-28T02:59:52.000Z",
      "xQuery": "30歳 会社辞め妻の海外赴任に同行"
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
