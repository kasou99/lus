window.LUS_X_NEWS = {
  "updatedAt": "2026-12-28T13:11:50.584Z",
  "items": [
    {
      "time": "21:59",
      "title": "キューバ大統領 米の攻撃受け訴え",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607976?source=rss",
      "publishedAt": "2026-12-28T12:59:55.000Z",
      "xQuery": "キューバ大統領 米の攻撃受け訴え"
    },
    {
      "time": "21:16",
      "title": "キューバ攻撃 なぜこのタイミング",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607970?source=rss",
      "publishedAt": "2026-12-28T12:16:40.000Z",
      "xQuery": "キューバ攻撃 なぜこのタイミング"
    },
    {
      "time": "21:22",
      "title": "円下落 一時1ドル162円台後半に",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607971?source=rss",
      "publishedAt": "2026-12-28T12:22:01.000Z",
      "xQuery": "円下落 一時1ドル162円台後半に"
    },
    {
      "time": "21:16",
      "title": "文科相辞任 野党側から批判の声",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607969?source=rss",
      "publishedAt": "2026-12-28T12:16:22.000Z",
      "xQuery": "文科相辞任 野党側から批判の声"
    },
    {
      "time": "22:02",
      "title": "不明児童を発見 生後9カ月狩猟犬",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607978?source=rss",
      "publishedAt": "2026-12-28T13:02:11.000Z",
      "xQuery": "不明児童を発見 生後9カ月狩猟犬"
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
