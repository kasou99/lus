window.LUS_X_NEWS = {
  "updatedAt": "2026-12-01T01:25:44.899Z",
  "items": [
    {
      "time": "09:51",
      "title": "季節外れの暖かさ 20℃超続出予想",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604647?source=rss",
      "publishedAt": "2026-12-01T00:51:38.000Z",
      "xQuery": "季節外れの暖かさ 20℃超続出予想"
    },
    {
      "time": "08:46",
      "title": "核禁条約 初の再検討会議が開幕",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604635?source=rss",
      "publishedAt": "2026-11-30T23:46:38.000Z",
      "xQuery": "核禁条約 初の再検討会議が開幕"
    },
    {
      "time": "09:29",
      "title": "住民票削除された子 初の実態調査",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604644?source=rss",
      "publishedAt": "2026-12-01T00:29:38.000Z",
      "xQuery": "住民票削除された子 初の実態調査"
    },
    {
      "time": "07:24",
      "title": "女性死亡の駅 ホームドアは未設置",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604627?source=rss",
      "publishedAt": "2026-11-30T22:24:40.000Z",
      "xQuery": "女性死亡の駅 ホームドアは未設置"
    },
    {
      "time": "09:46",
      "title": "大宮マルイ閉店へ 44年の歴史に幕",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604646?source=rss",
      "publishedAt": "2026-12-01T00:46:20.000Z",
      "xQuery": "大宮マルイ閉店へ 44年の歴史に幕"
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
