window.LUS_X_NEWS = {
  "updatedAt": "2026-12-11T05:39:37.280Z",
  "items": [
    {
      "time": "10:21",
      "title": "米大統領 イスラエル新首相に祝意",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605810?source=rss",
      "publishedAt": "2026-12-11T01:21:15.000Z",
      "xQuery": "米大統領 イスラエル新首相に祝意"
    },
    {
      "time": "11:52",
      "title": "正気でない トランプ氏がFRB批判",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605822?source=rss",
      "publishedAt": "2026-12-11T02:52:16.000Z",
      "xQuery": "正気でない トランプ氏がFRB批判"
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
      "time": "12:39",
      "title": "風俗店性交で妊娠 言えず2度出産",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605829?source=rss",
      "publishedAt": "2026-12-11T03:39:58.000Z",
      "xQuery": "風俗店性交で妊娠 言えず2度出産"
    },
    {
      "time": "12:14",
      "title": "生徒が暴力 教師1人退職5人休養",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605826?source=rss",
      "publishedAt": "2026-12-11T03:14:45.000Z",
      "xQuery": "生徒が暴力 教師1人退職5人休養"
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
