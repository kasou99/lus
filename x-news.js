window.LUS_X_NEWS = {
  "updatedAt": "2026-12-12T07:12:43.258Z",
  "items": [
    {
      "time": "14:55",
      "title": "福岡の蔵内前議長 証人尋問出頭へ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605957?source=rss",
      "publishedAt": "2026-12-12T05:55:04.000Z",
      "xQuery": "福岡の蔵内前議長 証人尋問出頭へ"
    },
    {
      "time": "14:52",
      "title": "2遺体 大学生のスマホ見つからず",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605959?source=rss",
      "publishedAt": "2026-12-12T05:52:37.000Z",
      "xQuery": "2遺体 大学生のスマホ見つからず"
    },
    {
      "time": "14:01",
      "title": "旅行業の倒産 前年の1.4倍に増加",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605951?source=rss",
      "publishedAt": "2026-12-12T05:01:57.000Z",
      "xQuery": "旅行業の倒産 前年の1.4倍に増加"
    },
    {
      "time": "15:46",
      "title": "搬送の患者 13分間酸素供給されず",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605964?source=rss",
      "publishedAt": "2026-12-12T06:46:09.000Z",
      "xQuery": "搬送の患者 13分間酸素供給されず"
    },
    {
      "time": "14:41",
      "title": "パンチくん最期 静かに息引き取る",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605956?source=rss",
      "publishedAt": "2026-12-12T05:41:57.000Z",
      "xQuery": "パンチくん最期 静かに息引き取る"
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
