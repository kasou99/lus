window.LUS_X_NEWS = {
  "updatedAt": "2026-11-30T09:37:59.624Z",
  "items": [
    {
      "time": "16:41",
      "title": "自民が高齢者定義見直し議論 狙い",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604565?source=rss",
      "publishedAt": "2026-11-30T07:41:12.000Z",
      "xQuery": "自民が高齢者定義見直し議論 狙い"
    },
    {
      "time": "17:08",
      "title": "1日は季節外れの暖かさ 東京20℃",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604569?source=rss",
      "publishedAt": "2026-11-30T08:08:52.000Z",
      "xQuery": "1日は季節外れの暖かさ 東京20℃"
    },
    {
      "time": "17:54",
      "title": "前橋のクマ 排水路内で姿を確認",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604581?source=rss",
      "publishedAt": "2026-11-30T08:54:16.000Z",
      "xQuery": "前橋のクマ 排水路内で姿を確認"
    },
    {
      "time": "17:54",
      "title": "AIが暗号解読のうわさ 懸念広がる",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604578?source=rss",
      "publishedAt": "2026-11-30T08:54:52.000Z",
      "xQuery": "AIが暗号解読のうわさ 懸念広がる"
    },
    {
      "time": "18:22",
      "title": "ポケカ1000万円相当 住宅から窃盗",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604583?source=rss",
      "publishedAt": "2026-11-30T09:22:13.000Z",
      "xQuery": "ポケカ1000万円相当 住宅から窃盗"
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
