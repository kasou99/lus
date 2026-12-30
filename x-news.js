window.LUS_X_NEWS = {
  "updatedAt": "2026-12-30T11:09:28.461Z",
  "items": [
    {
      "time": "17:19",
      "title": "年明け寒波がUターン直撃か 注意",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608191?source=rss",
      "publishedAt": "2026-12-30T08:19:45.000Z",
      "xQuery": "年明け寒波がUターン直撃か 注意"
    },
    {
      "time": "18:21",
      "title": "住宅ローン10年固定 3行金利下げ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608203?source=rss",
      "publishedAt": "2026-12-30T09:21:30.000Z",
      "xQuery": "住宅ローン10年固定 3行金利下げ"
    },
    {
      "time": "19:12",
      "title": "日本郵政 楽天G株で718億円損失",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608210?source=rss",
      "publishedAt": "2026-12-30T10:12:59.000Z",
      "xQuery": "日本郵政 楽天G株で718億円損失"
    },
    {
      "time": "19:59",
      "title": "はねられ顔に一生残る傷 女性憤り",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608216?source=rss",
      "publishedAt": "2026-12-30T10:59:10.000Z",
      "xQuery": "はねられ顔に一生残る傷 女性憤り"
    },
    {
      "time": "18:54",
      "title": "グッチの社内会議流出 反発広がる",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608208?source=rss",
      "publishedAt": "2026-12-30T09:54:41.000Z",
      "xQuery": "グッチの社内会議流出 反発広がる"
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
