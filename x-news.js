window.LUS_X_NEWS = {
  "updatedAt": "2026-11-29T14:10:30.183Z",
  "items": [
    {
      "time": "22:05",
      "title": "検察 要配慮情報漏えい25年度61件",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604466?source=rss",
      "publishedAt": "2026-11-29T13:05:57.000Z",
      "xQuery": "検察 要配慮情報漏えい25年度61件"
    },
    {
      "time": "21:19",
      "title": "首相会見の分析記事 朝日公開停止",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604462?source=rss",
      "publishedAt": "2026-11-29T12:19:03.000Z",
      "xQuery": "首相会見の分析記事 朝日公開停止"
    },
    {
      "time": "22:41",
      "title": "外環道で4台絡む事故 男性死亡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604472?source=rss",
      "publishedAt": "2026-11-29T13:41:11.000Z",
      "xQuery": "外環道で4台絡む事故 男性死亡"
    },
    {
      "time": "22:19",
      "title": "ヒョウ死ぬ 同居したオスが首かみ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604471?source=rss",
      "publishedAt": "2026-11-29T13:19:26.000Z",
      "xQuery": "ヒョウ死ぬ 同居したオスが首かみ"
    },
    {
      "time": "20:04",
      "title": "息子と血縁ないとわかり 頭真っ白",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604448?source=rss",
      "publishedAt": "2026-11-29T11:04:03.000Z",
      "xQuery": "息子と血縁ないとわかり 頭真っ白"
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
