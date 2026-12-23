window.LUS_X_NEWS = {
  "updatedAt": "2026-12-23T10:10:09.274Z",
  "items": [
    {
      "time": "17:29",
      "title": "イオン爆発 調査委が中間報告書",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607336?source=rss",
      "publishedAt": "2026-12-23T08:29:09.000Z",
      "xQuery": "イオン爆発 調査委が中間報告書"
    },
    {
      "time": "17:44",
      "title": "立憲 羽田氏ら5議員を除籍処分",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607343?source=rss",
      "publishedAt": "2026-12-23T08:44:48.000Z",
      "xQuery": "立憲 羽田氏ら5議員を除籍処分"
    },
    {
      "time": "16:26",
      "title": "脱線 運転士「スピード上がらず」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607327?source=rss",
      "publishedAt": "2026-12-23T07:26:44.000Z",
      "xQuery": "脱線 運転士「スピード上がらず」"
    },
    {
      "time": "18:13",
      "title": "中国の日本人学校 一部で存続危機",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607346?source=rss",
      "publishedAt": "2026-12-23T09:13:58.000Z",
      "xQuery": "中国の日本人学校 一部で存続危機"
    },
    {
      "time": "18:52",
      "title": "年末年始 一人暮らしの帰省事情",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607350?source=rss",
      "publishedAt": "2026-12-23T09:52:58.000Z",
      "xQuery": "年末年始 一人暮らしの帰省事情"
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
