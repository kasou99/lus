window.LUS_X_NEWS = {
  "updatedAt": "2026-11-29T02:16:06.136Z",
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
      "time": "09:00",
      "title": "タイ邦人殺害 重要参考人数人浮上",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604368?source=rss",
      "publishedAt": "2026-11-29T00:00:02.000Z",
      "xQuery": "タイ邦人殺害 重要参考人数人浮上"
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
      "time": "10:13",
      "title": "「スマホ依存」解消グッズが人気",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604375?source=rss",
      "publishedAt": "2026-11-29T01:13:16.000Z",
      "xQuery": "「スマホ依存」解消グッズが人気"
    },
    {
      "time": "10:17",
      "title": "外出に部屋着やパジャマ 潮流に",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604379?source=rss",
      "publishedAt": "2026-11-29T01:17:09.000Z",
      "xQuery": "外出に部屋着やパジャマ 潮流に"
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
