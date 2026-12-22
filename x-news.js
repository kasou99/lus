window.LUS_X_NEWS = {
  "updatedAt": "2026-12-22T01:38:13.452Z",
  "items": [
    {
      "time": "08:12",
      "title": "陸尉死亡で実施 特別防衛監察とは",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607133?source=rss",
      "publishedAt": "2026-12-21T23:12:08.000Z",
      "xQuery": "陸尉死亡で実施 特別防衛監察とは"
    },
    {
      "time": "08:10",
      "title": "安保理 暫定総長に事務次長推薦",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607132?source=rss",
      "publishedAt": "2026-12-21T23:10:47.000Z",
      "xQuery": "安保理 暫定総長に事務次長推薦"
    },
    {
      "time": "09:26",
      "title": "Claude新モデルに利用制限 批判",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607141?source=rss",
      "publishedAt": "2026-12-22T00:26:24.000Z",
      "xQuery": "Claude新モデルに利用制限 批判"
    },
    {
      "time": "10:20",
      "title": "マックポークなど3品 販売終了へ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607147?source=rss",
      "publishedAt": "2026-12-22T01:20:38.000Z",
      "xQuery": "マックポークなど3品 販売終了へ"
    },
    {
      "time": "09:05",
      "title": "ランチ代「300円未満」最多 調査",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607138?source=rss",
      "publishedAt": "2026-12-22T00:05:19.000Z",
      "xQuery": "ランチ代「300円未満」最多 調査"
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
