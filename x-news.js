window.LUS_X_NEWS = {
  "updatedAt": "2026-12-23T12:14:40.036Z",
  "items": [
    {
      "time": "19:56",
      "title": "定数削減法案 参院で可決し成立",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607363?source=rss",
      "publishedAt": "2026-12-23T10:56:31.000Z",
      "xQuery": "定数削減法案 参院で可決し成立"
    },
    {
      "time": "18:59",
      "title": "イオン爆発 遺族は報告書に疑念",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607357?source=rss",
      "publishedAt": "2026-12-23T09:59:39.000Z",
      "xQuery": "イオン爆発 遺族は報告書に疑念"
    },
    {
      "time": "20:02",
      "title": "トヨタと日産 提携交渉を開始へ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607362?source=rss",
      "publishedAt": "2026-12-23T11:02:25.000Z",
      "xQuery": "トヨタと日産 提携交渉を開始へ"
    },
    {
      "time": "19:08",
      "title": "楽天証券の漏えい 顧客5人が提訴",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607358?source=rss",
      "publishedAt": "2026-12-23T10:08:54.000Z",
      "xQuery": "楽天証券の漏えい 顧客5人が提訴"
    },
    {
      "time": "20:27",
      "title": "都営バスがあおり運転 停職6カ月",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607359?source=rss",
      "publishedAt": "2026-12-23T11:27:46.000Z",
      "xQuery": "都営バスがあおり運転 停職6カ月"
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
