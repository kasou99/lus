window.LUS_X_NEWS = {
  "updatedAt": "2026-12-17T10:35:07.037Z",
  "items": [
    {
      "time": "15:34",
      "title": "陸尉の遺族 殺されたと思っている",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606569?source=rss",
      "publishedAt": "2026-12-17T06:34:08.000Z",
      "xQuery": "陸尉の遺族 殺されたと思っている"
    },
    {
      "time": "17:36",
      "title": "知床沈没 社長側が2審も無罪主張",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606586?source=rss",
      "publishedAt": "2026-12-17T08:36:24.000Z",
      "xQuery": "知床沈没 社長側が2審も無罪主張"
    },
    {
      "time": "18:06",
      "title": "蔵内氏らハワイ滞在中4回ゴルフか",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606596?source=rss",
      "publishedAt": "2026-12-17T09:06:48.000Z",
      "xQuery": "蔵内氏らハワイ滞在中4回ゴルフか"
    },
    {
      "time": "17:18",
      "title": "死刑判決 渡辺被告「ショック」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606583?source=rss",
      "publishedAt": "2026-12-17T08:18:28.000Z",
      "xQuery": "死刑判決 渡辺被告「ショック」"
    },
    {
      "time": "18:22",
      "title": "11人重軽傷の事故「すごい衝撃」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606599?source=rss",
      "publishedAt": "2026-12-17T09:22:20.000Z",
      "xQuery": "11人重軽傷の事故「すごい衝撃」"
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
