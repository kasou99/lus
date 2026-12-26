window.LUS_X_NEWS = {
  "updatedAt": "2026-12-26T06:15:51.126Z",
  "items": [
    {
      "time": "14:50",
      "title": "京成押上線 全線で15時運転再開",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607669?source=rss",
      "publishedAt": "2026-12-26T05:50:24.000Z",
      "xQuery": "京成押上線 全線で15時運転再開"
    },
    {
      "time": "11:59",
      "title": "日本海側中心に平地でも大雪 警戒",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607655?source=rss",
      "publishedAt": "2026-12-26T02:59:13.000Z",
      "xQuery": "日本海側中心に平地でも大雪 警戒"
    },
    {
      "time": "13:23",
      "title": "JALとANAの計89便欠航 大雪影響",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607661?source=rss",
      "publishedAt": "2026-12-26T04:23:22.000Z",
      "xQuery": "JALとANAの計89便欠航 大雪影響"
    },
    {
      "time": "15:00",
      "title": "車スリップか 電柱衝突し18歳死亡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607668?source=rss",
      "publishedAt": "2026-12-26T06:00:11.000Z",
      "xQuery": "車スリップか 電柱衝突し18歳死亡"
    },
    {
      "time": "13:29",
      "title": "除雪タイヤショベルにひかれ死亡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607663?source=rss",
      "publishedAt": "2026-12-26T04:29:49.000Z",
      "xQuery": "除雪タイヤショベルにひかれ死亡"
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
