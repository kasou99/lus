window.LUS_X_NEWS = {
  "updatedAt": "2026-12-11T07:14:35.653Z",
  "items": [
    {
      "time": "16:01",
      "title": "中継 楽天証券の楠社長が記者会見",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605854?source=rss",
      "publishedAt": "2026-12-11T07:01:29.000Z",
      "xQuery": "中継 楽天証券の楠社長が記者会見"
    },
    {
      "time": "14:55",
      "title": "入管収容死訴訟 国に賠償命令",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605843?source=rss",
      "publishedAt": "2026-12-11T05:55:28.000Z",
      "xQuery": "入管収容死訴訟 国に賠償命令"
    },
    {
      "time": "15:31",
      "title": "私的訓練 小泉防衛相「強い怒り」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605845?source=rss",
      "publishedAt": "2026-12-11T06:31:58.000Z",
      "xQuery": "私的訓練 小泉防衛相「強い怒り」"
    },
    {
      "time": "14:11",
      "title": "頭に袋かぶせ尋問に耐える訓練か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605838?source=rss",
      "publishedAt": "2026-12-11T05:11:25.000Z",
      "xQuery": "頭に袋かぶせ尋問に耐える訓練か"
    },
    {
      "time": "15:47",
      "title": "小型機不明 教官2人と訓練生搭乗",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605847?source=rss",
      "publishedAt": "2026-12-11T06:47:17.000Z",
      "xQuery": "小型機不明 教官2人と訓練生搭乗"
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
