window.LUS_X_NEWS = {
  "updatedAt": "2026-12-05T07:11:02.278Z",
  "items": [
    {
      "time": "15:00",
      "title": "日本語文書の真偽で露が英仏非難",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605122?source=rss",
      "publishedAt": "2026-12-05T06:00:06.000Z",
      "xQuery": "日本語文書の真偽で露が英仏非難"
    },
    {
      "time": "13:30",
      "title": "美容医療巡り財務省提言 医師疑問",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605116?source=rss",
      "publishedAt": "2026-12-05T04:30:24.000Z",
      "xQuery": "美容医療巡り財務省提言 医師疑問"
    },
    {
      "time": "15:35",
      "title": "インフル「だらだら流行」が続く",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605128?source=rss",
      "publishedAt": "2026-12-05T06:35:29.000Z",
      "xQuery": "インフル「だらだら流行」が続く"
    },
    {
      "time": "15:21",
      "title": "タクシーにはねられ 歩行者重体",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605126?source=rss",
      "publishedAt": "2026-12-05T06:21:14.000Z",
      "xQuery": "タクシーにはねられ 歩行者重体"
    },
    {
      "time": "15:32",
      "title": "腸活 個人差着目のサービス相次ぐ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605127?source=rss",
      "publishedAt": "2026-12-05T06:32:39.000Z",
      "xQuery": "腸活 個人差着目のサービス相次ぐ"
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
