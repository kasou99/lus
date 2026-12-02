window.LUS_X_NEWS = {
  "updatedAt": "2026-12-02T04:44:06.223Z",
  "items": [
    {
      "time": "13:31",
      "title": "正恩氏が国賓訪中 踏み込んだ中国",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604784?source=rss",
      "publishedAt": "2026-12-02T04:31:53.000Z",
      "xQuery": "正恩氏が国賓訪中 踏み込んだ中国"
    },
    {
      "time": "12:20",
      "title": "スマホ記録抽出令状巡り 違法判断",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604768?source=rss",
      "publishedAt": "2026-12-02T03:20:25.000Z",
      "xQuery": "スマホ記録抽出令状巡り 違法判断"
    },
    {
      "time": "12:52",
      "title": "駅で死亡 道連れ恐れ女性に狙いか",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604779?source=rss",
      "publishedAt": "2026-12-02T03:52:06.000Z",
      "xQuery": "駅で死亡 道連れ恐れ女性に狙いか"
    },
    {
      "time": "12:46",
      "title": "首絞めて殺したと通報 部屋に遺体",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604778?source=rss",
      "publishedAt": "2026-12-02T03:46:00.000Z",
      "xQuery": "首絞めて殺したと通報 部屋に遺体"
    },
    {
      "time": "12:04",
      "title": "大麻リキッド購入疑い 早大生逮捕",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604766?source=rss",
      "publishedAt": "2026-12-02T03:04:48.000Z",
      "xQuery": "大麻リキッド購入疑い 早大生逮捕"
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
