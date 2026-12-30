window.LUS_X_NEWS = {
  "updatedAt": "2026-12-30T03:12:45.789Z",
  "items": [
    {
      "time": "12:01",
      "title": "原発30km圏の全半壊1.4万件 能登",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608148?source=rss",
      "publishedAt": "2026-12-30T03:01:49.000Z",
      "xQuery": "原発30km圏の全半壊1.4万件 能登"
    },
    {
      "time": "11:03",
      "title": "都心 67年ぶり年越しに本降り雨か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608142?source=rss",
      "publishedAt": "2026-12-30T02:03:38.000Z",
      "xQuery": "都心 67年ぶり年越しに本降り雨か"
    },
    {
      "time": "08:40",
      "title": "刃物持った男を警官制圧 男は死亡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608123?source=rss",
      "publishedAt": "2026-12-29T23:40:52.000Z",
      "xQuery": "刃物持った男を警官制圧 男は死亡"
    },
    {
      "time": "10:53",
      "title": "「Gemini」2モデルのコード流出",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608141?source=rss",
      "publishedAt": "2026-12-30T01:53:17.000Z",
      "xQuery": "「Gemini」2モデルのコード流出"
    },
    {
      "time": "10:28",
      "title": "ピューロランドがV字回復 背景",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608137?source=rss",
      "publishedAt": "2026-12-30T01:28:05.000Z",
      "xQuery": "ピューロランドがV字回復 背景"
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
