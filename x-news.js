window.LUS_X_NEWS = {
  "updatedAt": "2026-12-31T02:14:18.991Z",
  "items": [
    {
      "time": "09:41",
      "title": "浸水想定区域図に誤り 読売調査",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608265?source=rss",
      "publishedAt": "2026-12-31T00:41:04.000Z",
      "xQuery": "浸水想定区域図に誤り 読売調査"
    },
    {
      "time": "10:43",
      "title": "初日の出は見られる? 元日の天気",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608273?source=rss",
      "publishedAt": "2026-12-31T01:43:09.000Z",
      "xQuery": "初日の出は見られる? 元日の天気"
    },
    {
      "time": "10:12",
      "title": "キューバ攻撃 バンス副大統領沈黙",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608270?source=rss",
      "publishedAt": "2026-12-31T01:12:10.000Z",
      "xQuery": "キューバ攻撃 バンス副大統領沈黙"
    },
    {
      "time": "08:57",
      "title": "香港の駅構内に不審物 邦人を逮捕",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608261?source=rss",
      "publishedAt": "2026-12-30T23:57:47.000Z",
      "xQuery": "香港の駅構内に不審物 邦人を逮捕"
    },
    {
      "time": "10:21",
      "title": "細断した文書をAIが復元 対策は",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608272?source=rss",
      "publishedAt": "2026-12-31T01:21:22.000Z",
      "xQuery": "細断した文書をAIが復元 対策は"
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
