window.LUS_X_NEWS = {
  "updatedAt": "2026-12-18T05:10:01.958Z",
  "items": [
    {
      "time": "13:38",
      "title": "日銀が1.5%に利上げ あなたの声は",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606682?source=rss",
      "publishedAt": "2026-12-18T04:38:00.000Z",
      "xQuery": "日銀が1.5%に利上げ あなたの声は"
    },
    {
      "time": "14:02",
      "title": "子4人と4カ月以上断水生活 SOS",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606691?source=rss",
      "publishedAt": "2026-12-18T05:02:31.000Z",
      "xQuery": "子4人と4カ月以上断水生活 SOS"
    },
    {
      "time": "13:01",
      "title": "私的訓練で死亡 数日連続で暴行か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606680?source=rss",
      "publishedAt": "2026-12-18T04:01:27.000Z",
      "xQuery": "私的訓練で死亡 数日連続で暴行か"
    },
    {
      "time": "13:39",
      "title": "6.6億円の特殊詐欺被害 70代女性",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606685?source=rss",
      "publishedAt": "2026-12-18T04:39:07.000Z",
      "xQuery": "6.6億円の特殊詐欺被害 70代女性"
    },
    {
      "time": "13:31",
      "title": "減税 外食市場は3度目の転換点?",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606677?source=rss",
      "publishedAt": "2026-12-18T04:31:09.000Z",
      "xQuery": "減税 外食市場は3度目の転換点?"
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
