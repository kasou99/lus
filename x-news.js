window.LUS_X_NEWS = {
  "updatedAt": "2026-12-25T06:41:51.090Z",
  "items": [
    {
      "time": "13:42",
      "title": "首相 小泉防衛相を続投させる考え",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607552?source=rss",
      "publishedAt": "2026-12-25T04:42:41.000Z",
      "xQuery": "首相 小泉防衛相を続投させる考え"
    },
    {
      "time": "15:33",
      "title": "路上強盗「呼び出し型」に警戒を",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607564?source=rss",
      "publishedAt": "2026-12-25T06:33:39.000Z",
      "xQuery": "路上強盗「呼び出し型」に警戒を"
    },
    {
      "time": "13:42",
      "title": "経産省がサカナAIに最大220億円",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607557?source=rss",
      "publishedAt": "2026-12-25T04:42:00.000Z",
      "xQuery": "経産省がサカナAIに最大220億円"
    },
    {
      "time": "14:00",
      "title": "マイナポータル 30万人分漏えいか",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607560?source=rss",
      "publishedAt": "2026-12-25T05:00:45.000Z",
      "xQuery": "マイナポータル 30万人分漏えいか"
    },
    {
      "time": "13:18",
      "title": "セカスト カード番号などが漏えい",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607553?source=rss",
      "publishedAt": "2026-12-25T04:18:01.000Z",
      "xQuery": "セカスト カード番号などが漏えい"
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
