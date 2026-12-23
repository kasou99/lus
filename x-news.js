window.LUS_X_NEWS = {
  "updatedAt": "2026-12-23T23:35:35.782Z",
  "items": [
    {
      "time": "07:19",
      "title": "米中 貿易休戦6カ月延長で合意",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607385?source=rss",
      "publishedAt": "2026-12-23T22:19:33.000Z",
      "xQuery": "米中 貿易休戦6カ月延長で合意"
    },
    {
      "time": "08:24",
      "title": "露とウでXマス一時停戦が始まる",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607394?source=rss",
      "publishedAt": "2026-12-23T23:24:24.000Z",
      "xQuery": "露とウでXマス一時停戦が始まる"
    },
    {
      "time": "07:35",
      "title": "国連総会 暫定事務総長を任命",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607389?source=rss",
      "publishedAt": "2026-12-23T22:35:33.000Z",
      "xQuery": "国連総会 暫定事務総長を任命"
    },
    {
      "time": "06:45",
      "title": "逮捕の元自衛官「むち50回以上」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607384?source=rss",
      "publishedAt": "2026-12-23T21:45:49.000Z",
      "xQuery": "逮捕の元自衛官「むち50回以上」"
    },
    {
      "time": "08:12",
      "title": "栃木強殺 主導役に懸賞金800万円",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607392?source=rss",
      "publishedAt": "2026-12-23T23:12:31.000Z",
      "xQuery": "栃木強殺 主導役に懸賞金800万円"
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
