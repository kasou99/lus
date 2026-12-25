window.LUS_X_NEWS = {
  "updatedAt": "2026-12-25T08:35:15.997Z",
  "items": [
    {
      "time": "16:13",
      "title": "「自由党」正式発足 党首に羽田氏",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607567?source=rss",
      "publishedAt": "2026-12-25T07:13:51.000Z",
      "xQuery": "「自由党」正式発足 党首に羽田氏"
    },
    {
      "time": "16:33",
      "title": "「万博EVバス」190台を廃棄方針",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607573?source=rss",
      "publishedAt": "2026-12-25T07:33:36.000Z",
      "xQuery": "「万博EVバス」190台を廃棄方針"
    },
    {
      "time": "17:28",
      "title": "大手冬ボーナス 平均104万9千円",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607579?source=rss",
      "publishedAt": "2026-12-25T08:28:29.000Z",
      "xQuery": "大手冬ボーナス 平均104万9千円"
    },
    {
      "time": "15:31",
      "title": "誤って動脈損傷 手術後に患者死亡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607563?source=rss",
      "publishedAt": "2026-12-25T06:31:12.000Z",
      "xQuery": "誤って動脈損傷 手術後に患者死亡"
    },
    {
      "time": "17:06",
      "title": "エスカレーター 片側を空ける心理",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607577?source=rss",
      "publishedAt": "2026-12-25T08:06:01.000Z",
      "xQuery": "エスカレーター 片側を空ける心理"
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
