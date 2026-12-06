window.LUS_X_NEWS = {
  "updatedAt": "2026-12-06T04:12:41.688Z",
  "items": [
    {
      "time": "11:45",
      "title": "九州で記録的大雨 午後も厳重警戒",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605221?source=rss",
      "publishedAt": "2026-12-06T02:45:45.000Z",
      "xQuery": "九州で記録的大雨 午後も厳重警戒"
    },
    {
      "time": "10:03",
      "title": "AI大手2社 ネットの脆弱性に声明",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605210?source=rss",
      "publishedAt": "2026-12-06T01:03:24.000Z",
      "xQuery": "AI大手2社 ネットの脆弱性に声明"
    },
    {
      "time": "11:40",
      "title": "ホルムズ海峡でタンカー5隻が爆発",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605219?source=rss",
      "publishedAt": "2026-12-06T02:40:01.000Z",
      "xQuery": "ホルムズ海峡でタンカー5隻が爆発"
    },
    {
      "time": "12:35",
      "title": "SCOグループ元代表逮捕 傷害疑い",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605225?source=rss",
      "publishedAt": "2026-12-06T03:35:00.000Z",
      "xQuery": "SCOグループ元代表逮捕 傷害疑い"
    },
    {
      "time": "10:32",
      "title": "西成の病院で看護師一斉退職 真相",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605214?source=rss",
      "publishedAt": "2026-12-06T01:32:02.000Z",
      "xQuery": "西成の病院で看護師一斉退職 真相"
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
