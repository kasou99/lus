window.LUS_X_NEWS = {
  "updatedAt": "2026-12-19T08:11:41.022Z",
  "items": [
    {
      "time": "15:37",
      "title": "安保3文書改定 米露など各国反応",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606811?source=rss",
      "publishedAt": "2026-12-19T06:37:15.000Z",
      "xQuery": "安保3文書改定 米露など各国反応"
    },
    {
      "time": "15:16",
      "title": "予報官泣かせ 難しい関東の雪予想",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606808?source=rss",
      "publishedAt": "2026-12-19T06:16:15.000Z",
      "xQuery": "予報官泣かせ 難しい関東の雪予想"
    },
    {
      "time": "16:57",
      "title": "渡辺優樹被告 接見で見せた素顔",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606829?source=rss",
      "publishedAt": "2026-12-19T07:57:43.000Z",
      "xQuery": "渡辺優樹被告 接見で見せた素顔"
    },
    {
      "time": "16:16",
      "title": "住宅で刃物刺さった女性発見 死亡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606817?source=rss",
      "publishedAt": "2026-12-19T07:16:06.000Z",
      "xQuery": "住宅で刃物刺さった女性発見 死亡"
    },
    {
      "time": "16:33",
      "title": "車事故現場 マンホールで女児発見",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606822?source=rss",
      "publishedAt": "2026-12-19T07:33:05.000Z",
      "xQuery": "車事故現場 マンホールで女児発見"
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
