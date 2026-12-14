window.LUS_X_NEWS = {
  "updatedAt": "2026-12-14T04:45:05.086Z",
  "items": [
    {
      "time": "12:59",
      "title": "中国で拘束の邦人製薬社員が帰国",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606189?source=rss",
      "publishedAt": "2026-12-14T03:59:20.000Z",
      "xQuery": "中国で拘束の邦人製薬社員が帰国"
    },
    {
      "time": "11:53",
      "title": "首相が米到着 G20サミット出席へ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606178?source=rss",
      "publishedAt": "2026-12-14T02:53:17.000Z",
      "xQuery": "首相が米到着 G20サミット出席へ"
    },
    {
      "time": "12:20",
      "title": "九州自動車道で6台が事故 4人搬送",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606181?source=rss",
      "publishedAt": "2026-12-14T03:20:43.000Z",
      "xQuery": "九州自動車道で6台が事故 4人搬送"
    },
    {
      "time": "11:46",
      "title": "Microsoft Azure障害 日本も影響",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606176?source=rss",
      "publishedAt": "2026-12-14T02:46:25.000Z",
      "xQuery": "Microsoft Azure障害 日本も影響"
    },
    {
      "time": "13:12",
      "title": "私的訓練参加者 病院搬送に難色か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606190?source=rss",
      "publishedAt": "2026-12-14T04:12:07.000Z",
      "xQuery": "私的訓練参加者 病院搬送に難色か"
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
