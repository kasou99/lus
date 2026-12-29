window.LUS_X_NEWS = {
  "updatedAt": "2026-12-29T13:35:42.692Z",
  "items": [
    {
      "time": "20:24",
      "title": "米が攻撃 キューバとの対話不透明",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608084?source=rss",
      "publishedAt": "2026-12-29T11:24:23.000Z",
      "xQuery": "米が攻撃 キューバとの対話不透明"
    },
    {
      "time": "20:58",
      "title": "露大統領 軍のミス認める異例対応",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608087?source=rss",
      "publishedAt": "2026-12-29T11:58:44.000Z",
      "xQuery": "露大統領 軍のミス認める異例対応"
    },
    {
      "time": "21:07",
      "title": "不正生コン マンション40件で使用",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608089?source=rss",
      "publishedAt": "2026-12-29T12:07:09.000Z",
      "xQuery": "不正生コン マンション40件で使用"
    },
    {
      "time": "19:23",
      "title": "死亡事故 運転女性からアルコール",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608076?source=rss",
      "publishedAt": "2026-12-29T10:23:49.000Z",
      "xQuery": "死亡事故 運転女性からアルコール"
    },
    {
      "time": "22:00",
      "title": "ワタミへのTOBが成立 上場廃止へ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608093?source=rss",
      "publishedAt": "2026-12-29T13:00:10.000Z",
      "xQuery": "ワタミへのTOBが成立 上場廃止へ"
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
