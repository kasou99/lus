window.LUS_X_NEWS = {
  "updatedAt": "2026-12-19T17:07:37.287Z",
  "items": [
    {
      "time": "22:53",
      "title": "地震続発の恐れ 調査委「注意を」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606873?source=rss",
      "publishedAt": "2026-12-19T13:53:56.000Z",
      "xQuery": "地震続発の恐れ 調査委「注意を」"
    },
    {
      "time": "23:33",
      "title": "20日関東で積雪恐れ 路面凍結注意",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606879?source=rss",
      "publishedAt": "2026-12-19T14:33:04.000Z",
      "xQuery": "20日関東で積雪恐れ 路面凍結注意"
    },
    {
      "time": "23:16",
      "title": "27年度の防衛省予算案 全容が判明",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606877?source=rss",
      "publishedAt": "2026-12-19T14:16:45.000Z",
      "xQuery": "27年度の防衛省予算案 全容が判明"
    },
    {
      "time": "22:25",
      "title": "私的訓練 陸自で死亡通知出されず",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606868?source=rss",
      "publishedAt": "2026-12-19T13:25:01.000Z",
      "xQuery": "私的訓練 陸自で死亡通知出されず"
    },
    {
      "time": "20:51",
      "title": "「家族じまい」相談 年末増加の訳",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606858?source=rss",
      "publishedAt": "2026-12-19T11:51:49.000Z",
      "xQuery": "「家族じまい」相談 年末増加の訳"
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
