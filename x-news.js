window.LUS_X_NEWS = {
  "updatedAt": "2026-11-30T03:16:19.319Z",
  "items": [
    {
      "time": "10:38",
      "title": "金正恩氏が訪中へ 習近平氏が招待",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604516?source=rss",
      "publishedAt": "2026-11-30T01:38:56.000Z",
      "xQuery": "金正恩氏が訪中へ 習近平氏が招待"
    },
    {
      "time": "11:11",
      "title": "文科相 同名パーティー25年に8回",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604519?source=rss",
      "publishedAt": "2026-11-30T02:11:06.000Z",
      "xQuery": "文科相 同名パーティー25年に8回"
    },
    {
      "time": "11:33",
      "title": "市誤送付で個人情報SNS拡散 恐怖",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604525?source=rss",
      "publishedAt": "2026-11-30T02:33:53.000Z",
      "xQuery": "市誤送付で個人情報SNS拡散 恐怖"
    },
    {
      "time": "11:25",
      "title": "異例 子どもの自転車側に過失100%",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604524?source=rss",
      "publishedAt": "2026-11-30T02:25:09.000Z",
      "xQuery": "異例 子どもの自転車側に過失100%"
    },
    {
      "time": "11:47",
      "title": "家族系YouTuber物議 問題の本質",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604526?source=rss",
      "publishedAt": "2026-11-30T02:47:52.000Z",
      "xQuery": "家族系YouTuber物議 問題の本質"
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
