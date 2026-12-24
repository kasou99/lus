window.LUS_X_NEWS = {
  "updatedAt": "2026-12-24T12:37:37.417Z",
  "items": [
    {
      "time": "20:35",
      "title": "米IT2社 無許可天気予報を是正",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607472?source=rss",
      "publishedAt": "2026-12-24T11:35:28.000Z",
      "xQuery": "米IT2社 無許可天気予報を是正"
    },
    {
      "time": "18:23",
      "title": "高齢者の医療費負担 どう考える",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607461?source=rss",
      "publishedAt": "2026-12-24T09:23:52.000Z",
      "xQuery": "高齢者の医療費負担 どう考える"
    },
    {
      "time": "20:05",
      "title": "名古屋で強盗被害 類似手口に注意",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607469?source=rss",
      "publishedAt": "2026-12-24T11:05:29.000Z",
      "xQuery": "名古屋で強盗被害 類似手口に注意"
    },
    {
      "time": "21:02",
      "title": "GMO 停止のFX関連サービス終了",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607477?source=rss",
      "publishedAt": "2026-12-24T12:02:37.000Z",
      "xQuery": "GMO 停止のFX関連サービス終了"
    },
    {
      "time": "20:43",
      "title": "「冬ねぶた祭り」巡り疑義 青森県",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607475?source=rss",
      "publishedAt": "2026-12-24T11:43:46.000Z",
      "xQuery": "「冬ねぶた祭り」巡り疑義 青森県"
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
