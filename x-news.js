window.LUS_X_NEWS = {
  "updatedAt": "2026-12-23T10:35:17.910Z",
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
      "time": "19:08",
      "title": "楽天証券の漏えい 顧客5人が提訴",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607358?source=rss",
      "publishedAt": "2026-12-23T10:08:54.000Z",
      "xQuery": "楽天証券の漏えい 顧客5人が提訴"
    },
    {
      "time": "18:52",
      "title": "年末年始 一人暮らしの帰省事情",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607350?source=rss",
      "publishedAt": "2026-12-23T09:52:58.000Z",
      "xQuery": "年末年始 一人暮らしの帰省事情"
    },
    {
      "time": "18:27",
      "title": "半年で10kg減に成功 AI活用のコツ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607348?source=rss",
      "publishedAt": "2026-12-23T09:27:04.000Z",
      "xQuery": "半年で10kg減に成功 AI活用のコツ"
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
