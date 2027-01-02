window.LUS_X_NEWS = {
  "updatedAt": "2027-01-02T03:35:53.691Z",
  "items": [
    {
      "time": "12:18",
      "title": "速報箱根 中大が首位で最終5区に",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608539?source=rss",
      "publishedAt": "2027-01-02T03:18:37.000Z",
      "xQuery": "速報箱根 中大が首位で最終5区に"
    },
    {
      "time": "10:49",
      "title": "大雪 会津北部中部で交通障害恐れ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608527?source=rss",
      "publishedAt": "2027-01-02T01:49:48.000Z",
      "xQuery": "大雪 会津北部中部で交通障害恐れ"
    },
    {
      "time": "11:19",
      "title": "イラン攻撃 数日継続する見通し",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608531?source=rss",
      "publishedAt": "2027-01-02T02:19:22.000Z",
      "xQuery": "イラン攻撃 数日継続する見通し"
    },
    {
      "time": "09:53",
      "title": "イラン 米イスラエルに報復を表明",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608522?source=rss",
      "publishedAt": "2027-01-02T00:53:33.000Z",
      "xQuery": "イラン 米イスラエルに報復を表明"
    },
    {
      "time": "08:51",
      "title": "ペット用おせちに商機 紀文も参入",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608514?source=rss",
      "publishedAt": "2027-01-01T23:51:38.000Z",
      "xQuery": "ペット用おせちに商機 紀文も参入"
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
