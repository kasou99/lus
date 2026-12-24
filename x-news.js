window.LUS_X_NEWS = {
  "updatedAt": "2026-12-24T07:36:23.362Z",
  "items": [
    {
      "time": "15:21",
      "title": "Xマスは雨予想 その後は最強寒波",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607434?source=rss",
      "publishedAt": "2026-12-24T06:21:27.000Z",
      "xQuery": "Xマスは雨予想 その後は最強寒波"
    },
    {
      "time": "14:45",
      "title": "築40年超の病院建て替え10%補助へ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607429?source=rss",
      "publishedAt": "2026-12-24T05:45:08.000Z",
      "xQuery": "築40年超の病院建て替え10%補助へ"
    },
    {
      "time": "14:41",
      "title": "京成押上線 運行再開のめど立たず",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607430?source=rss",
      "publishedAt": "2026-12-24T05:41:44.000Z",
      "xQuery": "京成押上線 運行再開のめど立たず"
    },
    {
      "time": "13:43",
      "title": "専門料理店の倒産が過去最多 背景",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607417?source=rss",
      "publishedAt": "2026-12-24T04:43:13.000Z",
      "xQuery": "専門料理店の倒産が過去最多 背景"
    },
    {
      "time": "14:49",
      "title": "サンタ追跡作戦 今年は空自不参加",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607432?source=rss",
      "publishedAt": "2026-12-24T05:49:35.000Z",
      "xQuery": "サンタ追跡作戦 今年は空自不参加"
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
