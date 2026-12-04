window.LUS_X_NEWS = {
  "updatedAt": "2026-12-04T13:36:21.984Z",
  "items": [
    {
      "time": "22:06",
      "title": "ロシア核研究施設で爆発 5人死亡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605066?source=rss",
      "publishedAt": "2026-12-04T13:06:10.000Z",
      "xQuery": "ロシア核研究施設で爆発 5人死亡"
    },
    {
      "time": "21:19",
      "title": "LINEヤフーで情報流出 最長7年",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605057?source=rss",
      "publishedAt": "2026-12-04T12:19:34.000Z",
      "xQuery": "LINEヤフーで情報流出 最長7年"
    },
    {
      "time": "20:20",
      "title": "尹氏に懲役23年 平壌へ無人機投入",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605058?source=rss",
      "publishedAt": "2026-12-04T11:20:21.000Z",
      "xQuery": "尹氏に懲役23年 平壌へ無人機投入"
    },
    {
      "time": "21:33",
      "title": "旧免許証流用 静岡県警が理由説明",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605063?source=rss",
      "publishedAt": "2026-12-04T12:33:53.000Z",
      "xQuery": "旧免許証流用 静岡県警が理由説明"
    },
    {
      "time": "22:05",
      "title": "妻遺体遺棄疑い 夫は遅刻し出勤か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605065?source=rss",
      "publishedAt": "2026-12-04T13:05:20.000Z",
      "xQuery": "妻遺体遺棄疑い 夫は遅刻し出勤か"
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
