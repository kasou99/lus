window.LUS_X_NEWS = {
  "updatedAt": "2026-12-06T10:10:34.999Z",
  "items": [
    {
      "time": "18:18",
      "title": "熊本・大分 線状降水帯発生の恐れ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605266?source=rss",
      "publishedAt": "2026-12-06T09:18:30.000Z",
      "xQuery": "熊本・大分 線状降水帯発生の恐れ"
    },
    {
      "time": "18:20",
      "title": "福岡県議会 旅行業者に偽造を指示",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605265?source=rss",
      "publishedAt": "2026-12-06T09:20:52.000Z",
      "xQuery": "福岡県議会 旅行業者に偽造を指示"
    },
    {
      "time": "17:43",
      "title": "クマ被害 前橋市長「深くおわび」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605261?source=rss",
      "publishedAt": "2026-12-06T08:43:43.000Z",
      "xQuery": "クマ被害 前橋市長「深くおわび」"
    },
    {
      "time": "15:13",
      "title": "千葉豪雨の日になぜ運転 行動分析",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605244?source=rss",
      "publishedAt": "2026-12-06T06:13:51.000Z",
      "xQuery": "千葉豪雨の日になぜ運転 行動分析"
    },
    {
      "time": "18:49",
      "title": "運転講習代表逮捕 HPと実態に差",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605268?source=rss",
      "publishedAt": "2026-12-06T09:49:33.000Z",
      "xQuery": "運転講習代表逮捕 HPと実態に差"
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
