window.LUS_X_NEWS = {
  "updatedAt": "2026-12-06T02:36:18.752Z",
  "items": [
    {
      "time": "10:01",
      "title": "福岡県などに線状降水帯直前予測",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605211?source=rss",
      "publishedAt": "2026-12-06T01:01:55.000Z",
      "xQuery": "福岡県などに線状降水帯直前予測"
    },
    {
      "time": "09:17",
      "title": "建設や医療にAI重点導入 政府案",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605205?source=rss",
      "publishedAt": "2026-12-06T00:17:04.000Z",
      "xQuery": "建設や医療にAI重点導入 政府案"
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
      "time": "08:52",
      "title": "前橋のクマ 排水路出て人襲ったか",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605204?source=rss",
      "publishedAt": "2026-12-05T23:52:12.000Z",
      "xQuery": "前橋のクマ 排水路出て人襲ったか"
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
