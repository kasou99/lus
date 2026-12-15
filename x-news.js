window.LUS_X_NEWS = {
  "updatedAt": "2026-12-15T13:38:12.388Z",
  "items": [
    {
      "time": "20:23",
      "title": "都心寒く感じても暖冬傾向 背景",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606358?source=rss",
      "publishedAt": "2026-12-15T11:23:02.000Z",
      "xQuery": "都心寒く感じても暖冬傾向 背景"
    },
    {
      "time": "21:52",
      "title": "100歳母殺害 80歳に猶予付き判決",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606367?source=rss",
      "publishedAt": "2026-12-15T12:52:55.000Z",
      "xQuery": "100歳母殺害 80歳に猶予付き判決"
    },
    {
      "time": "21:09",
      "title": "蓮池透さん死去 家族会元事務局長",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606363?source=rss",
      "publishedAt": "2026-12-15T12:09:17.000Z",
      "xQuery": "蓮池透さん死去 家族会元事務局長"
    },
    {
      "time": "22:14",
      "title": "12月は卵1パック314円 最高値更新",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606372?source=rss",
      "publishedAt": "2026-12-15T13:14:55.000Z",
      "xQuery": "12月は卵1パック314円 最高値更新"
    },
    {
      "time": "22:10",
      "title": "同僚が突然の心肺停止 AEDで救う",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606370?source=rss",
      "publishedAt": "2026-12-15T13:10:23.000Z",
      "xQuery": "同僚が突然の心肺停止 AEDで救う"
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
