window.LUS_X_NEWS = {
  "updatedAt": "2026-11-30T01:13:27.171Z",
  "items": [
    {
      "time": "08:16",
      "title": "スペイン総選挙 左派政権が敗北",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604496?source=rss",
      "publishedAt": "2026-11-29T23:16:48.000Z",
      "xQuery": "スペイン総選挙 左派政権が敗北"
    },
    {
      "time": "09:23",
      "title": "ICC分担金前倒し拠出 欧州で拡大",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604506?source=rss",
      "publishedAt": "2026-11-30T00:23:08.000Z",
      "xQuery": "ICC分担金前倒し拠出 欧州で拡大"
    },
    {
      "time": "09:44",
      "title": "住宅火災 20代の姉妹と連絡取れず",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604508?source=rss",
      "publishedAt": "2026-11-30T00:44:37.000Z",
      "xQuery": "住宅火災 20代の姉妹と連絡取れず"
    },
    {
      "time": "07:43",
      "title": "修学旅行で男子がのぞき 生徒怒り",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604491?source=rss",
      "publishedAt": "2026-11-29T22:43:07.000Z",
      "xQuery": "修学旅行で男子がのぞき 生徒怒り"
    },
    {
      "time": "08:46",
      "title": "日本の「ぶつかり族」海外も報道",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604501?source=rss",
      "publishedAt": "2026-11-29T23:46:14.000Z",
      "xQuery": "日本の「ぶつかり族」海外も報道"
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
