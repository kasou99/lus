window.LUS_X_NEWS = {
  "updatedAt": "2026-12-10T01:17:54.277Z",
  "items": [
    {
      "time": "07:29",
      "title": "安保関連費「GDP比3%」の方針",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605657?source=rss",
      "publishedAt": "2026-12-09T22:29:09.000Z",
      "xQuery": "安保関連費「GDP比3%」の方針"
    },
    {
      "time": "09:56",
      "title": "水星探査機「みお」 欧州機と分離",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605670?source=rss",
      "publishedAt": "2026-12-10T00:56:22.000Z",
      "xQuery": "水星探査機「みお」 欧州機と分離"
    },
    {
      "time": "08:37",
      "title": "福岡県議会の視察 行程表改ざんか",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605664?source=rss",
      "publishedAt": "2026-12-09T23:37:26.000Z",
      "xQuery": "福岡県議会の視察 行程表改ざんか"
    },
    {
      "time": "09:56",
      "title": "ホンダ社長に40代 約半世紀ぶり",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605673?source=rss",
      "publishedAt": "2026-12-10T00:56:25.000Z",
      "xQuery": "ホンダ社長に40代 約半世紀ぶり"
    },
    {
      "time": "07:47",
      "title": "露拘束記者 パパは元気だと伝えて",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605659?source=rss",
      "publishedAt": "2026-12-09T22:47:18.000Z",
      "xQuery": "露拘束記者 パパは元気だと伝えて"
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
