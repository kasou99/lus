window.LUS_X_NEWS = {
  "updatedAt": "2026-12-15T08:42:10.216Z",
  "items": [
    {
      "time": "17:33",
      "title": "画像流出 パーク24社長が引責辞任",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606340?source=rss",
      "publishedAt": "2026-12-15T08:33:25.000Z",
      "xQuery": "画像流出 パーク24社長が引責辞任"
    },
    {
      "time": "16:59",
      "title": "円相場が下落 一時1ドル162円台",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606334?source=rss",
      "publishedAt": "2026-12-15T07:59:15.000Z",
      "xQuery": "円相場が下落 一時1ドル162円台"
    },
    {
      "time": "16:19",
      "title": "NYの中国人殺害 被告が無罪主張",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606330?source=rss",
      "publishedAt": "2026-12-15T07:19:58.000Z",
      "xQuery": "NYの中国人殺害 被告が無罪主張"
    },
    {
      "time": "17:17",
      "title": "夫婦はねられ 車いす押す妻が死亡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606337?source=rss",
      "publishedAt": "2026-12-15T08:17:14.000Z",
      "xQuery": "夫婦はねられ 車いす押す妻が死亡"
    },
    {
      "time": "17:05",
      "title": "逃走オオカミ 昨年脱走した母の子",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606336?source=rss",
      "publishedAt": "2026-12-15T08:05:40.000Z",
      "xQuery": "逃走オオカミ 昨年脱走した母の子"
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
