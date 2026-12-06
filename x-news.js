window.LUS_X_NEWS = {
  "updatedAt": "2026-12-06T08:35:16.633Z",
  "items": [
    {
      "time": "16:08",
      "title": "日銀 1.5%程度に今月利上げへ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605253?source=rss",
      "publishedAt": "2026-12-06T07:08:57.000Z",
      "xQuery": "日銀 1.5%程度に今月利上げへ"
    },
    {
      "time": "16:50",
      "title": "居酒屋倒産 過去最多ペースの実情",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605257?source=rss",
      "publishedAt": "2026-12-06T07:50:54.000Z",
      "xQuery": "居酒屋倒産 過去最多ペースの実情"
    },
    {
      "time": "17:26",
      "title": "クリステルさん運転 2人負傷事故",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605260?source=rss",
      "publishedAt": "2026-12-06T08:26:00.000Z",
      "xQuery": "クリステルさん運転 2人負傷事故"
    },
    {
      "time": "16:11",
      "title": "浴槽で父を殺そうとした疑い 逮捕",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605252?source=rss",
      "publishedAt": "2026-12-06T07:11:03.000Z",
      "xQuery": "浴槽で父を殺そうとした疑い 逮捕"
    },
    {
      "time": "13:41",
      "title": "若年層でNISA取り崩す動き なぜ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605234?source=rss",
      "publishedAt": "2026-12-06T04:41:07.000Z",
      "xQuery": "若年層でNISA取り崩す動き なぜ"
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
