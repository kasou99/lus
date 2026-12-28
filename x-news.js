window.LUS_X_NEWS = {
  "updatedAt": "2026-12-28T23:35:53.695Z",
  "items": [
    {
      "time": "07:09",
      "title": "米大統領 キューバ攻撃の成功強調",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607992?source=rss",
      "publishedAt": "2026-12-28T22:09:51.000Z",
      "xQuery": "米大統領 キューバ攻撃の成功強調"
    },
    {
      "time": "07:49",
      "title": "キューバ大統領 威圧下の対話拒否",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607998?source=rss",
      "publishedAt": "2026-12-28T22:49:25.000Z",
      "xQuery": "キューバ大統領 威圧下の対話拒否"
    },
    {
      "time": "08:00",
      "title": "防衛相 Xで訓示投稿「深く反省」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608002?source=rss",
      "publishedAt": "2026-12-28T23:00:32.000Z",
      "xQuery": "防衛相 Xで訓示投稿「深く反省」"
    },
    {
      "time": "07:51",
      "title": "山中に女性遺体 遺棄疑い男逮捕へ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608000?source=rss",
      "publishedAt": "2026-12-28T22:51:43.000Z",
      "xQuery": "山中に女性遺体 遺棄疑い男逮捕へ"
    },
    {
      "time": "07:43",
      "title": "佳子さま32歳 共生社会の実現望む",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607997?source=rss",
      "publishedAt": "2026-12-28T22:43:00.000Z",
      "xQuery": "佳子さま32歳 共生社会の実現望む"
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
