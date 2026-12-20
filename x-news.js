window.LUS_X_NEWS = {
  "updatedAt": "2026-12-20T02:13:14.657Z",
  "items": [
    {
      "time": "11:02",
      "title": "東海や関東甲信 平地も雪の見込み",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606912?source=rss",
      "publishedAt": "2026-12-20T02:02:50.000Z",
      "xQuery": "東海や関東甲信 平地も雪の見込み"
    },
    {
      "time": "08:23",
      "title": "復興団地6割災害リスク 能登地震",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606891?source=rss",
      "publishedAt": "2026-12-19T23:23:37.000Z",
      "xQuery": "復興団地6割災害リスク 能登地震"
    },
    {
      "time": "09:26",
      "title": "米 セルビア爆発に露関与と分析か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606898?source=rss",
      "publishedAt": "2026-12-20T00:26:47.000Z",
      "xQuery": "米 セルビア爆発に露関与と分析か"
    },
    {
      "time": "10:02",
      "title": "オートバイと車衝突 14歳意識不明",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606903?source=rss",
      "publishedAt": "2026-12-20T01:02:37.000Z",
      "xQuery": "オートバイと車衝突 14歳意識不明"
    },
    {
      "time": "09:32",
      "title": "MIXI復調 mixi・モンストの次の柱",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606900?source=rss",
      "publishedAt": "2026-12-20T00:32:41.000Z",
      "xQuery": "MIXI復調 mixi・モンストの次の柱"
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
