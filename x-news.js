window.LUS_X_NEWS = {
  "updatedAt": "2026-12-08T08:14:51.647Z",
  "items": [
    {
      "time": "16:24",
      "title": "防衛費巡る攻防 首相は「板挟み」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605486?source=rss",
      "publishedAt": "2026-12-08T07:24:33.000Z",
      "xQuery": "防衛費巡る攻防 首相は「板挟み」"
    },
    {
      "time": "16:26",
      "title": "「私的訓練」で死亡 陸幕長が言及",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605487?source=rss",
      "publishedAt": "2026-12-08T07:26:18.000Z",
      "xQuery": "「私的訓練」で死亡 陸幕長が言及"
    },
    {
      "time": "16:57",
      "title": "交番襲撃死刑判決 被告は無言貫く",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605490?source=rss",
      "publishedAt": "2026-12-08T07:57:04.000Z",
      "xQuery": "交番襲撃死刑判決 被告は無言貫く"
    },
    {
      "time": "15:30",
      "title": "兵庫県職員の自己都合退職 急増",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605483?source=rss",
      "publishedAt": "2026-12-08T06:30:25.000Z",
      "xQuery": "兵庫県職員の自己都合退職 急増"
    },
    {
      "time": "15:59",
      "title": "KARTE 情報流出2億件超す可能性",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605485?source=rss",
      "publishedAt": "2026-12-08T06:59:03.000Z",
      "xQuery": "KARTE 情報流出2億件超す可能性"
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
