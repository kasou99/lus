window.LUS_X_NEWS = {
  "updatedAt": "2026-12-11T01:43:42.716Z",
  "items": [
    {
      "time": "10:26",
      "title": "サントリー障害 11日出荷業務停止",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605811?source=rss",
      "publishedAt": "2026-12-11T01:26:45.000Z",
      "xQuery": "サントリー障害 11日出荷業務停止"
    },
    {
      "time": "09:21",
      "title": "日経平均株価 一時2000円超下落",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605802?source=rss",
      "publishedAt": "2026-12-11T00:21:36.000Z",
      "xQuery": "日経平均株価 一時2000円超下落"
    },
    {
      "time": "09:04",
      "title": "いじめのよう 陸尉死亡現場の隊員",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605800?source=rss",
      "publishedAt": "2026-12-11T00:04:21.000Z",
      "xQuery": "いじめのよう 陸尉死亡現場の隊員"
    },
    {
      "time": "10:13",
      "title": "楽天証券 情報最大163万件漏えい",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605806?source=rss",
      "publishedAt": "2026-12-11T01:13:10.000Z",
      "xQuery": "楽天証券 情報最大163万件漏えい"
    },
    {
      "time": "09:54",
      "title": "MS製品脆弱性 政府更新呼びかけ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605808?source=rss",
      "publishedAt": "2026-12-11T00:54:22.000Z",
      "xQuery": "MS製品脆弱性 政府更新呼びかけ"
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
