window.LUS_X_NEWS = {
  "updatedAt": "2026-12-16T08:36:08.694Z",
  "items": [
    {
      "time": "16:57",
      "title": "G20宣言「気候変動」に言及なし",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606458?source=rss",
      "publishedAt": "2026-12-16T07:57:50.000Z",
      "xQuery": "G20宣言「気候変動」に言及なし"
    },
    {
      "time": "16:22",
      "title": "三菱重に下請法違反で勧告 公取委",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606453?source=rss",
      "publishedAt": "2026-12-16T07:22:46.000Z",
      "xQuery": "三菱重に下請法違反で勧告 公取委"
    },
    {
      "time": "17:01",
      "title": "歩道のアーケード倒壊 3人下敷き",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606459?source=rss",
      "publishedAt": "2026-12-16T08:01:33.000Z",
      "xQuery": "歩道のアーケード倒壊 3人下敷き"
    },
    {
      "time": "17:08",
      "title": "エーザイ 39年ぶりにトップ交代",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606460?source=rss",
      "publishedAt": "2026-12-16T08:08:36.000Z",
      "xQuery": "エーザイ 39年ぶりにトップ交代"
    },
    {
      "time": "15:26",
      "title": "LUUPに追突され重傷 男性憤り",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606447?source=rss",
      "publishedAt": "2026-12-16T06:26:50.000Z",
      "xQuery": "LUUPに追突され重傷 男性憤り"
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
