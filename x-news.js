window.LUS_X_NEWS = {
  "updatedAt": "2026-12-01T04:18:00.704Z",
  "items": [
    {
      "time": "12:02",
      "title": "津軽地方で竜巻発生か 電柱折れる",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604663?source=rss",
      "publishedAt": "2026-12-01T03:02:44.000Z",
      "xQuery": "津軽地方で竜巻発生か 電柱折れる"
    },
    {
      "time": "10:03",
      "title": "知事の公邸 廃止の動きが広がる",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604648?source=rss",
      "publishedAt": "2026-12-01T01:03:41.000Z",
      "xQuery": "知事の公邸 廃止の動きが広がる"
    },
    {
      "time": "11:06",
      "title": "日本版DBS改修困難 新規開発へ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604651?source=rss",
      "publishedAt": "2026-12-01T02:06:44.000Z",
      "xQuery": "日本版DBS改修困難 新規開発へ"
    },
    {
      "time": "13:06",
      "title": "ホームドアない駅を選んだ 男供述",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604669?source=rss",
      "publishedAt": "2026-12-01T04:06:24.000Z",
      "xQuery": "ホームドアない駅を選んだ 男供述"
    },
    {
      "time": "11:56",
      "title": "母親と失踪した小3 気遣う元校長",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604661?source=rss",
      "publishedAt": "2026-12-01T02:56:36.000Z",
      "xQuery": "母親と失踪した小3 気遣う元校長"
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
