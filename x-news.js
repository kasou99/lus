window.LUS_X_NEWS = {
  "updatedAt": "2026-12-11T12:44:53.279Z",
  "items": [
    {
      "time": "21:04",
      "title": "不明の小型機の破片と確認 海保",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605888?source=rss",
      "publishedAt": "2026-12-11T12:04:16.000Z",
      "xQuery": "不明の小型機の破片と確認 海保"
    },
    {
      "time": "19:45",
      "title": "消費減税法案 参院特別委で否決",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605882?source=rss",
      "publishedAt": "2026-12-11T10:45:32.000Z",
      "xQuery": "消費減税法案 参院特別委で否決"
    },
    {
      "time": "19:59",
      "title": "楽天証券の情報流出 集団訴訟へ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605883?source=rss",
      "publishedAt": "2026-12-11T10:59:50.000Z",
      "xQuery": "楽天証券の情報流出 集団訴訟へ"
    },
    {
      "time": "19:43",
      "title": "「転生」でヒットに グラスや菓子",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605872?source=rss",
      "publishedAt": "2026-12-11T10:43:40.000Z",
      "xQuery": "「転生」でヒットに グラスや菓子"
    },
    {
      "time": "21:21",
      "title": "パンチくん死ぬ 9日から食欲不振",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605889?source=rss",
      "publishedAt": "2026-12-11T12:21:04.000Z",
      "xQuery": "パンチくん死ぬ 9日から食欲不振"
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
