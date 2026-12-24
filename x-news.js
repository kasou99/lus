window.LUS_X_NEWS = {
  "updatedAt": "2026-12-24T11:09:30.964Z",
  "items": [
    {
      "time": "15:47",
      "title": "MSも無許可で天気予報業務 是正",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607437?source=rss",
      "publishedAt": "2026-12-24T06:47:13.000Z",
      "xQuery": "MSも無許可で天気予報業務 是正"
    },
    {
      "time": "18:29",
      "title": "普天間返還 期日明確化へ協議開始",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607453?source=rss",
      "publishedAt": "2026-12-24T09:29:52.000Z",
      "xQuery": "普天間返還 期日明確化へ協議開始"
    },
    {
      "time": "18:20",
      "title": "NTTドコモ障害 総務省が厳重注意",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607459?source=rss",
      "publishedAt": "2026-12-24T09:20:33.000Z",
      "xQuery": "NTTドコモ障害 総務省が厳重注意"
    },
    {
      "time": "19:39",
      "title": "入管収容死巡る訴訟 国が控訴",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607467?source=rss",
      "publishedAt": "2026-12-24T10:39:13.000Z",
      "xQuery": "入管収容死巡る訴訟 国が控訴"
    },
    {
      "time": "16:56",
      "title": "テスラ 個人にサイバーキャブ納車",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607445?source=rss",
      "publishedAt": "2026-12-24T07:56:59.000Z",
      "xQuery": "テスラ 個人にサイバーキャブ納車"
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
