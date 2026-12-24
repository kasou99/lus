window.LUS_X_NEWS = {
  "updatedAt": "2026-12-24T08:35:41.571Z",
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
      "time": "15:11",
      "title": "校外活動は必ず下見 ガイド改定案",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607433?source=rss",
      "publishedAt": "2026-12-24T06:11:04.000Z",
      "xQuery": "校外活動は必ず下見 ガイド改定案"
    },
    {
      "time": "16:41",
      "title": "死刑判決不服 渡辺優樹被告が控訴",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607443?source=rss",
      "publishedAt": "2026-12-24T07:41:48.000Z",
      "xQuery": "死刑判決不服 渡辺優樹被告が控訴"
    },
    {
      "time": "16:42",
      "title": "メルカリモバイル終了へ 格安SIM",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607444?source=rss",
      "publishedAt": "2026-12-24T07:42:13.000Z",
      "xQuery": "メルカリモバイル終了へ 格安SIM"
    },
    {
      "time": "16:29",
      "title": "372年ぶり イブにスーパームーン",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607441?source=rss",
      "publishedAt": "2026-12-24T07:29:51.000Z",
      "xQuery": "372年ぶり イブにスーパームーン"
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
