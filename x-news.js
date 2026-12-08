window.LUS_X_NEWS = {
  "updatedAt": "2026-12-08T05:36:49.042Z",
  "items": [
    {
      "time": "14:19",
      "title": "富山交番襲撃事件 判決主文後回し",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605477?source=rss",
      "publishedAt": "2026-12-08T05:19:31.000Z",
      "xQuery": "富山交番襲撃事件 判決主文後回し"
    },
    {
      "time": "13:51",
      "title": "物価高倒産 初の年間1000件突破",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605475?source=rss",
      "publishedAt": "2026-12-08T04:51:49.000Z",
      "xQuery": "物価高倒産 初の年間1000件突破"
    },
    {
      "time": "14:14",
      "title": "パルクローゼット 約960万件流出",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605476?source=rss",
      "publishedAt": "2026-12-08T05:14:38.000Z",
      "xQuery": "パルクローゼット 約960万件流出"
    },
    {
      "time": "11:47",
      "title": "NY中国系移民殺害の罪で少年起訴",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605459?source=rss",
      "publishedAt": "2026-12-08T02:47:28.000Z",
      "xQuery": "NY中国系移民殺害の罪で少年起訴"
    },
    {
      "time": "13:20",
      "title": "京都市バス二重価格へ 条例可決",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605472?source=rss",
      "publishedAt": "2026-12-08T04:20:41.000Z",
      "xQuery": "京都市バス二重価格へ 条例可決"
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
