window.LUS_X_NEWS = {
  "updatedAt": "2026-12-20T10:08:32.631Z",
  "items": [
    {
      "time": "16:44",
      "title": "関東で大雪恐れ 交通への影響注意",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606954?source=rss",
      "publishedAt": "2026-12-20T07:44:24.000Z",
      "xQuery": "関東で大雪恐れ 交通への影響注意"
    },
    {
      "time": "18:08",
      "title": "予防的通行止めも 各地の交通情報",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606963?source=rss",
      "publishedAt": "2026-12-20T09:08:13.000Z",
      "xQuery": "予防的通行止めも 各地の交通情報"
    },
    {
      "time": "18:27",
      "title": "東京で初雪 平年より14日早い観測",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606966?source=rss",
      "publishedAt": "2026-12-20T09:27:58.000Z",
      "xQuery": "東京で初雪 平年より14日早い観測"
    },
    {
      "time": "17:49",
      "title": "中国主導のAI協力機構 運用を開始",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606962?source=rss",
      "publishedAt": "2026-12-20T08:49:11.000Z",
      "xQuery": "中国主導のAI協力機構 運用を開始"
    },
    {
      "time": "18:08",
      "title": "釣りの父子海に転落 子が心肺停止",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606964?source=rss",
      "publishedAt": "2026-12-20T09:08:53.000Z",
      "xQuery": "釣りの父子海に転落 子が心肺停止"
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
