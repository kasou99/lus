window.LUS_X_NEWS = {
  "updatedAt": "2026-12-10T23:36:03.037Z",
  "items": [
    {
      "time": "08:09",
      "title": "イスラエル新政権 今後の焦点は",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605791?source=rss",
      "publishedAt": "2026-12-10T23:09:13.000Z",
      "xQuery": "イスラエル新政権 今後の焦点は"
    },
    {
      "time": "07:18",
      "title": "就活前倒しへ 選考3月、内定7月に",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605784?source=rss",
      "publishedAt": "2026-12-10T22:18:47.000Z",
      "xQuery": "就活前倒しへ 選考3月、内定7月に"
    },
    {
      "time": "07:39",
      "title": "硤合さん メダル授与に「感激」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605786?source=rss",
      "publishedAt": "2026-12-10T22:39:20.000Z",
      "xQuery": "硤合さん メダル授与に「感激」"
    },
    {
      "time": "07:50",
      "title": "芥川賞候補5作発表 19歳大学生ら",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605787?source=rss",
      "publishedAt": "2026-12-10T22:50:35.000Z",
      "xQuery": "芥川賞候補5作発表 19歳大学生ら"
    },
    {
      "time": "08:05",
      "title": "米誌・今年の人 AnthropicのCEO",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605790?source=rss",
      "publishedAt": "2026-12-10T23:05:45.000Z",
      "xQuery": "米誌・今年の人 AnthropicのCEO"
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
