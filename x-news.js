window.LUS_X_NEWS = {
  "updatedAt": "2026-12-05T04:35:29.978Z",
  "items": [
    {
      "time": "11:15",
      "title": "プーチン氏 米開催G20出席見送り",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605104?source=rss",
      "publishedAt": "2026-12-05T02:15:39.000Z",
      "xQuery": "プーチン氏 米開催G20出席見送り"
    },
    {
      "time": "08:42",
      "title": "出産基本単価 50万円台半ばで検討",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605092?source=rss",
      "publishedAt": "2026-12-04T23:42:26.000Z",
      "xQuery": "出産基本単価 50万円台半ばで検討"
    },
    {
      "time": "12:22",
      "title": "まるで梅雨 6日から異例の長雨か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605109?source=rss",
      "publishedAt": "2026-12-05T03:22:22.000Z",
      "xQuery": "まるで梅雨 6日から異例の長雨か"
    },
    {
      "time": "12:07",
      "title": "ホンダ社長に49歳の四竈氏昇格へ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605107?source=rss",
      "publishedAt": "2026-12-05T03:07:53.000Z",
      "xQuery": "ホンダ社長に49歳の四竈氏昇格へ"
    },
    {
      "time": "12:16",
      "title": "スーツケース放置に住民怒り 大阪",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605108?source=rss",
      "publishedAt": "2026-12-05T03:16:55.000Z",
      "xQuery": "スーツケース放置に住民怒り 大阪"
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
