window.LUS_X_NEWS = {
  "updatedAt": "2026-12-04T05:11:45.719Z",
  "items": [
    {
      "time": "12:54",
      "title": "核禁条約の「政治宣言」草案判明",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605021?source=rss",
      "publishedAt": "2026-12-04T03:54:09.000Z",
      "xQuery": "核禁条約の「政治宣言」草案判明"
    },
    {
      "time": "12:26",
      "title": "大阪3歳死亡 監禁疑い両親再逮捕",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605018?source=rss",
      "publishedAt": "2026-12-04T03:26:11.000Z",
      "xQuery": "大阪3歳死亡 監禁疑い両親再逮捕"
    },
    {
      "time": "12:46",
      "title": "中低所得者支援 最大10万円で調整",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605020?source=rss",
      "publishedAt": "2026-12-04T03:46:37.000Z",
      "xQuery": "中低所得者支援 最大10万円で調整"
    },
    {
      "time": "11:47",
      "title": "電車がクマと衝突 周囲にクマ複数",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605007?source=rss",
      "publishedAt": "2026-12-04T02:47:45.000Z",
      "xQuery": "電車がクマと衝突 周囲にクマ複数"
    },
    {
      "time": "12:19",
      "title": "20代 3人に1人「職場で孤独」調査",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605011?source=rss",
      "publishedAt": "2026-12-04T03:19:20.000Z",
      "xQuery": "20代 3人に1人「職場で孤独」調査"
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
