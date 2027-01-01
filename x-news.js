window.LUS_X_NEWS = {
  "updatedAt": "2027-01-01T03:37:42.725Z",
  "items": [
    {
      "time": "12:15",
      "title": "三が日 日本海側を中心に冬の嵐",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608432?source=rss",
      "publishedAt": "2027-01-01T03:15:41.000Z",
      "xQuery": "三が日 日本海側を中心に冬の嵐"
    },
    {
      "time": "11:31",
      "title": "福岡県の議会会計 県がチェックへ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608425?source=rss",
      "publishedAt": "2027-01-01T02:31:38.000Z",
      "xQuery": "福岡県の議会会計 県がチェックへ"
    },
    {
      "time": "11:13",
      "title": "元日に妻子4人失った44歳 歌う今",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608424?source=rss",
      "publishedAt": "2027-01-01T02:13:11.000Z",
      "xQuery": "元日に妻子4人失った44歳 歌う今"
    },
    {
      "time": "09:46",
      "title": "こどもNISAスタート 年間60万円",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608413?source=rss",
      "publishedAt": "2027-01-01T00:46:09.000Z",
      "xQuery": "こどもNISAスタート 年間60万円"
    },
    {
      "time": "12:24",
      "title": "神社で倒木と通報 初詣客3人けが",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608433?source=rss",
      "publishedAt": "2027-01-01T03:24:01.000Z",
      "xQuery": "神社で倒木と通報 初詣客3人けが"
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
