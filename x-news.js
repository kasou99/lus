window.LUS_X_NEWS = {
  "updatedAt": "2026-12-28T10:35:47.939Z",
  "items": [
    {
      "time": "17:34",
      "title": "反撃ならキューバに更なる攻撃 米",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607942?source=rss",
      "publishedAt": "2026-12-28T08:34:57.000Z",
      "xQuery": "反撃ならキューバに更なる攻撃 米"
    },
    {
      "time": "18:31",
      "title": "キューバ指導者に亡命圧力 米報道",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607948?source=rss",
      "publishedAt": "2026-12-28T09:31:41.000Z",
      "xQuery": "キューバ指導者に亡命圧力 米報道"
    },
    {
      "time": "18:45",
      "title": "熊本地震「母子避難所」が支えに",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607952?source=rss",
      "publishedAt": "2026-12-28T09:45:33.000Z",
      "xQuery": "熊本地震「母子避難所」が支えに"
    },
    {
      "time": "15:19",
      "title": "植松死刑囚執行巡り 代理人が批判",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607921?source=rss",
      "publishedAt": "2026-12-28T06:19:29.000Z",
      "xQuery": "植松死刑囚執行巡り 代理人が批判"
    },
    {
      "time": "18:25",
      "title": "信長巡る伝説の巨石 40m下に転落",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607949?source=rss",
      "publishedAt": "2026-12-28T09:25:00.000Z",
      "xQuery": "信長巡る伝説の巨石 40m下に転落"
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
