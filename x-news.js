window.LUS_X_NEWS = {
  "updatedAt": "2026-12-28T16:11:21.378Z",
  "items": [
    {
      "time": "23:36",
      "title": "キューバ外相 米との外交断絶表明",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607989?source=rss",
      "publishedAt": "2026-12-28T14:36:37.000Z",
      "xQuery": "キューバ外相 米との外交断絶表明"
    },
    {
      "time": "00:20",
      "title": "米大統領会見 キューバ攻撃正当化",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607991?source=rss",
      "publishedAt": "2026-12-28T15:20:58.000Z",
      "xQuery": "米大統領会見 キューバ攻撃正当化"
    },
    {
      "time": "22:25",
      "title": "中国・ロシア キューバ攻撃を非難",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607981?source=rss",
      "publishedAt": "2026-12-28T13:25:24.000Z",
      "xQuery": "中国・ロシア キューバ攻撃を非難"
    },
    {
      "time": "22:36",
      "title": "植松死刑囚の刑執行 遺族らの願い",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607977?source=rss",
      "publishedAt": "2026-12-28T13:36:45.000Z",
      "xQuery": "植松死刑囚の刑執行 遺族らの願い"
    },
    {
      "time": "22:02",
      "title": "不明児童を発見 生後9カ月狩猟犬",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607978?source=rss",
      "publishedAt": "2026-12-28T13:02:11.000Z",
      "xQuery": "不明児童を発見 生後9カ月狩猟犬"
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
