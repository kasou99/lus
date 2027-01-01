window.LUS_X_NEWS = {
  "updatedAt": "2027-01-01T11:09:17.060Z",
  "items": [
    {
      "time": "19:18",
      "title": "日本海側 3日にかけ積雪急増恐れ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608476?source=rss",
      "publishedAt": "2027-01-01T10:18:05.000Z",
      "xQuery": "日本海側 3日にかけ積雪急増恐れ"
    },
    {
      "time": "17:27",
      "title": "米 カナダ車関税35%に引き上げへ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608463?source=rss",
      "publishedAt": "2027-01-01T08:27:38.000Z",
      "xQuery": "米 カナダ車関税35%に引き上げへ"
    },
    {
      "time": "18:37",
      "title": "中国恒大の中核子会社が破産 報道",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608472?source=rss",
      "publishedAt": "2027-01-01T09:37:34.000Z",
      "xQuery": "中国恒大の中核子会社が破産 報道"
    },
    {
      "time": "19:32",
      "title": "餅つまらせ7人搬送うち1人重体 都",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608478?source=rss",
      "publishedAt": "2027-01-01T10:32:27.000Z",
      "xQuery": "餅つまらせ7人搬送うち1人重体 都"
    },
    {
      "time": "18:39",
      "title": "三が日は体験期間「171」への電話",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608470?source=rss",
      "publishedAt": "2027-01-01T09:39:18.000Z",
      "xQuery": "三が日は体験期間「171」への電話"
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
