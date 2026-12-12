window.LUS_X_NEWS = {
  "updatedAt": "2026-12-12T03:15:27.245Z",
  "items": [
    {
      "time": "09:12",
      "title": "3人搭乗の不明小型機 墜落と断定",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605926?source=rss",
      "publishedAt": "2026-12-12T00:12:42.000Z",
      "xQuery": "3人搭乗の不明小型機 墜落と断定"
    },
    {
      "time": "11:15",
      "title": "キーウ車爆発 ウ軍将官ら4人死亡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605937?source=rss",
      "publishedAt": "2026-12-12T02:15:39.000Z",
      "xQuery": "キーウ車爆発 ウ軍将官ら4人死亡"
    },
    {
      "time": "10:19",
      "title": "減税控え 食品値上げ前倒しの動き",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605934?source=rss",
      "publishedAt": "2026-12-12T01:19:12.000Z",
      "xQuery": "減税控え 食品値上げ前倒しの動き"
    },
    {
      "time": "09:16",
      "title": "歯科院長射殺 3カ月で不満増幅か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605927?source=rss",
      "publishedAt": "2026-12-12T00:16:12.000Z",
      "xQuery": "歯科院長射殺 3カ月で不満増幅か"
    },
    {
      "time": "11:54",
      "title": "パンチくん悼む 献花台でファン涙",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605941?source=rss",
      "publishedAt": "2026-12-12T02:54:04.000Z",
      "xQuery": "パンチくん悼む 献花台でファン涙"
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
