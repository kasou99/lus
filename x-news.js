window.LUS_X_NEWS = {
  "updatedAt": "2026-12-12T11:36:33.167Z",
  "items": [
    {
      "time": "18:59",
      "title": "陸自再編案 4個方面隊14個師団に",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605991?source=rss",
      "publishedAt": "2026-12-12T09:59:11.000Z",
      "xQuery": "陸自再編案 4個方面隊14個師団に"
    },
    {
      "time": "17:21",
      "title": "コンゴのエボラ感染者1.3万人超",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605981?source=rss",
      "publishedAt": "2026-12-12T08:21:56.000Z",
      "xQuery": "コンゴのエボラ感染者1.3万人超"
    },
    {
      "time": "19:33",
      "title": "住宅で女性死亡 自殺の男性関与か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605997?source=rss",
      "publishedAt": "2026-12-12T10:33:08.000Z",
      "xQuery": "住宅で女性死亡 自殺の男性関与か"
    },
    {
      "time": "19:47",
      "title": "介護崩壊 カメラに入居者からSOS",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605996?source=rss",
      "publishedAt": "2026-12-12T10:47:05.000Z",
      "xQuery": "介護崩壊 カメラに入居者からSOS"
    },
    {
      "time": "20:26",
      "title": "賃上げでも生活苦 見えない負担",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606003?source=rss",
      "publishedAt": "2026-12-12T11:26:50.000Z",
      "xQuery": "賃上げでも生活苦 見えない負担"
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
