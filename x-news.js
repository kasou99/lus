window.LUS_X_NEWS = {
  "updatedAt": "2026-12-26T07:35:19.092Z",
  "items": [
    {
      "time": "16:10",
      "title": "揺れるいのちの党 離党届ラッシュ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607679?source=rss",
      "publishedAt": "2026-12-26T07:10:05.000Z",
      "xQuery": "揺れるいのちの党 離党届ラッシュ"
    },
    {
      "time": "13:23",
      "title": "後発地震注意情報 経験どう生かす",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607660?source=rss",
      "publishedAt": "2026-12-26T04:23:50.000Z",
      "xQuery": "後発地震注意情報 経験どう生かす"
    },
    {
      "time": "15:49",
      "title": "山陽道でトラックが池に転落 死亡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607676?source=rss",
      "publishedAt": "2026-12-26T06:49:25.000Z",
      "xQuery": "山陽道でトラックが池に転落 死亡"
    },
    {
      "time": "14:20",
      "title": "児童館の役割 SNSの浸透で変化",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607666?source=rss",
      "publishedAt": "2026-12-26T05:20:54.000Z",
      "xQuery": "児童館の役割 SNSの浸透で変化"
    },
    {
      "time": "16:17",
      "title": "27年初日の出 拝める所は限定的か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607682?source=rss",
      "publishedAt": "2026-12-26T07:17:20.000Z",
      "xQuery": "27年初日の出 拝める所は限定的か"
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
