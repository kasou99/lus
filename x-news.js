window.LUS_X_NEWS = {
  "updatedAt": "2026-12-03T08:45:32.527Z",
  "items": [
    {
      "time": "17:34",
      "title": "ネパール災害 不明3915人死亡認定",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604940?source=rss",
      "publishedAt": "2026-12-03T08:34:34.000Z",
      "xQuery": "ネパール災害 不明3915人死亡認定"
    },
    {
      "time": "14:04",
      "title": "露がウ各地に大規模攻撃 24人死亡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604913?source=rss",
      "publishedAt": "2026-12-03T05:04:46.000Z",
      "xQuery": "露がウ各地に大規模攻撃 24人死亡"
    },
    {
      "time": "16:44",
      "title": "へき地で続く医療撤退 打開の試み",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604929?source=rss",
      "publishedAt": "2026-12-03T07:44:37.000Z",
      "xQuery": "へき地で続く医療撤退 打開の試み"
    },
    {
      "time": "16:24",
      "title": "農具刺さり生徒死亡 県に賠償命令",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604931?source=rss",
      "publishedAt": "2026-12-03T07:24:15.000Z",
      "xQuery": "農具刺さり生徒死亡 県に賠償命令"
    },
    {
      "time": "17:37",
      "title": "スポーツカー衝突炎上事故 男逮捕",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604943?source=rss",
      "publishedAt": "2026-12-03T08:37:33.000Z",
      "xQuery": "スポーツカー衝突炎上事故 男逮捕"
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
