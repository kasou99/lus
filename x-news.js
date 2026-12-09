window.LUS_X_NEWS = {
  "updatedAt": "2026-12-09T22:11:49.616Z",
  "items": [
    {
      "time": "06:11",
      "title": "米FRBが0.25%利上げ 今年2回目",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605653?source=rss",
      "publishedAt": "2026-12-09T21:11:34.000Z",
      "xQuery": "米FRBが0.25%利上げ 今年2回目"
    },
    {
      "time": "00:41",
      "title": "道新記者 3/13まで勾留延長決定",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605651?source=rss",
      "publishedAt": "2026-12-09T15:41:51.000Z",
      "xQuery": "道新記者 3/13まで勾留延長決定"
    },
    {
      "time": "22:16",
      "title": "三原則 緊急時の核持ち込み容認へ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605644?source=rss",
      "publishedAt": "2026-12-09T13:16:12.000Z",
      "xQuery": "三原則 緊急時の核持ち込み容認へ"
    },
    {
      "time": "22:08",
      "title": "私的訓練 3尉の遺族ら「つらい」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605643?source=rss",
      "publishedAt": "2026-12-09T13:08:25.000Z",
      "xQuery": "私的訓練 3尉の遺族ら「つらい」"
    },
    {
      "time": "21:07",
      "title": "8階から誤って転落したか 6歳死亡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605639?source=rss",
      "publishedAt": "2026-12-09T12:07:40.000Z",
      "xQuery": "8階から誤って転落したか 6歳死亡"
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
