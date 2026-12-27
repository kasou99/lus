window.LUS_X_NEWS = {
  "updatedAt": "2026-12-27T00:29:04.836Z",
  "items": [
    {
      "time": "08:00",
      "title": "日本海側中心に雪 車立ち往生警戒",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607746?source=rss",
      "publishedAt": "2026-12-26T23:00:02.000Z",
      "xQuery": "日本海側中心に雪 車立ち往生警戒"
    },
    {
      "time": "07:37",
      "title": "出生率の目標値 13県が取り下げ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607741?source=rss",
      "publishedAt": "2026-12-26T22:37:19.000Z",
      "xQuery": "出生率の目標値 13県が取り下げ"
    },
    {
      "time": "08:28",
      "title": "視察の宿泊先など 蔵内氏が選定か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607749?source=rss",
      "publishedAt": "2026-12-26T23:28:09.000Z",
      "xQuery": "視察の宿泊先など 蔵内氏が選定か"
    },
    {
      "time": "08:36",
      "title": "新聞店で火事 逃げ遅れ6人と通報",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607750?source=rss",
      "publishedAt": "2026-12-26T23:36:41.000Z",
      "xQuery": "新聞店で火事 逃げ遅れ6人と通報"
    },
    {
      "time": "07:46",
      "title": "3歳死亡 幼稚園の活動で雪遊び",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607743?source=rss",
      "publishedAt": "2026-12-26T22:46:48.000Z",
      "xQuery": "3歳死亡 幼稚園の活動で雪遊び"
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
