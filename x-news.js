window.LUS_X_NEWS = {
  "updatedAt": "2026-12-02T12:22:04.869Z",
  "items": [
    {
      "time": "19:07",
      "title": "訪中の金氏 身体情報漏えい警戒か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604826?source=rss",
      "publishedAt": "2026-12-02T10:07:33.000Z",
      "xQuery": "訪中の金氏 身体情報漏えい警戒か"
    },
    {
      "time": "19:55",
      "title": "支援金は年27万円超も 財務相示唆",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604831?source=rss",
      "publishedAt": "2026-12-02T10:55:35.000Z",
      "xQuery": "支援金は年27万円超も 財務相示唆"
    },
    {
      "time": "21:13",
      "title": "実習船で不同意わいせつ疑い 逮捕",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604837?source=rss",
      "publishedAt": "2026-12-02T12:13:38.000Z",
      "xQuery": "実習船で不同意わいせつ疑い 逮捕"
    },
    {
      "time": "19:45",
      "title": "端末高熱で女児けが ネジ混入原因",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604830?source=rss",
      "publishedAt": "2026-12-02T10:45:24.000Z",
      "xQuery": "端末高熱で女児けが ネジ混入原因"
    },
    {
      "time": "20:40",
      "title": "国道にネコ置き去り 約30匹を保護",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604834?source=rss",
      "publishedAt": "2026-12-02T11:40:13.000Z",
      "xQuery": "国道にネコ置き去り 約30匹を保護"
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
