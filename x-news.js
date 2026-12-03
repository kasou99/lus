window.LUS_X_NEWS = {
  "updatedAt": "2026-12-03T13:41:52.721Z",
  "items": [
    {
      "time": "21:26",
      "title": "消費減税巡り外食産業支援へ 政府",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604962?source=rss",
      "publishedAt": "2026-12-03T12:26:20.000Z",
      "xQuery": "消費減税巡り外食産業支援へ 政府"
    },
    {
      "time": "18:13",
      "title": "失業後の再就職 早期なら手当増へ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604947?source=rss",
      "publishedAt": "2026-12-03T09:13:30.000Z",
      "xQuery": "失業後の再就職 早期なら手当増へ"
    },
    {
      "time": "19:53",
      "title": "馬喰町駅事件 AIの画像がSNS拡散",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604955?source=rss",
      "publishedAt": "2026-12-03T10:53:10.000Z",
      "xQuery": "馬喰町駅事件 AIの画像がSNS拡散"
    },
    {
      "time": "22:26",
      "title": "記事で被害者住所を詳細記載 批判",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604968?source=rss",
      "publishedAt": "2026-12-03T13:26:12.000Z",
      "xQuery": "記事で被害者住所を詳細記載 批判"
    },
    {
      "time": "20:09",
      "title": "今年の車「エルグランド」に決定",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604953?source=rss",
      "publishedAt": "2026-12-03T11:09:15.000Z",
      "xQuery": "今年の車「エルグランド」に決定"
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
