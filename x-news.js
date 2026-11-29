window.LUS_X_NEWS = {
  "updatedAt": "2026-11-29T02:36:33.656Z",
  "items": [
    {
      "time": "10:18",
      "title": "冷たい風 日本海側は広く雪や雨に",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604378?source=rss",
      "publishedAt": "2026-11-29T01:18:13.000Z",
      "xQuery": "冷たい風 日本海側は広く雪や雨に"
    },
    {
      "time": "09:06",
      "title": "ミャンマー軍相次ぎ空爆 内戦激化",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604369?source=rss",
      "publishedAt": "2026-11-29T00:06:57.000Z",
      "xQuery": "ミャンマー軍相次ぎ空爆 内戦激化"
    },
    {
      "time": "10:47",
      "title": "三軒茶屋で殴られ男性死亡 男逃走",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604382?source=rss",
      "publishedAt": "2026-11-29T01:47:17.000Z",
      "xQuery": "三軒茶屋で殴られ男性死亡 男逃走"
    },
    {
      "time": "09:56",
      "title": "セブン カンボジアから来月撤退",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604373?source=rss",
      "publishedAt": "2026-11-29T00:56:17.000Z",
      "xQuery": "セブン カンボジアから来月撤退"
    },
    {
      "time": "10:21",
      "title": "マッチョ積極採用 介護業界で挑戦",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604377?source=rss",
      "publishedAt": "2026-11-29T01:21:56.000Z",
      "xQuery": "マッチョ積極採用 介護業界で挑戦"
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
