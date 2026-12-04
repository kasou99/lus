window.LUS_X_NEWS = {
  "updatedAt": "2026-12-04T23:09:54.995Z",
  "items": [
    {
      "time": "07:56",
      "title": "万博建設費 当初比で計464億円増",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605085?source=rss",
      "publishedAt": "2026-12-04T22:56:41.000Z",
      "xQuery": "万博建設費 当初比で計464億円増"
    },
    {
      "time": "08:00",
      "title": "簗氏 26年衆院選でも運動員買収か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605086?source=rss",
      "publishedAt": "2026-12-04T23:00:18.000Z",
      "xQuery": "簗氏 26年衆院選でも運動員買収か"
    },
    {
      "time": "23:08",
      "title": "米11月雇用6000人減 予想下回る",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605074?source=rss",
      "publishedAt": "2026-12-04T14:08:22.000Z",
      "xQuery": "米11月雇用6000人減 予想下回る"
    },
    {
      "time": "07:32",
      "title": "建設業界の退職金上乗せへ 厚労省",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605081?source=rss",
      "publishedAt": "2026-12-04T22:32:01.000Z",
      "xQuery": "建設業界の退職金上乗せへ 厚労省"
    },
    {
      "time": "07:21",
      "title": "ダンプで死亡ひき逃げ疑い 逮捕",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605080?source=rss",
      "publishedAt": "2026-12-04T22:21:57.000Z",
      "xQuery": "ダンプで死亡ひき逃げ疑い 逮捕"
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
