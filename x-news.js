window.LUS_X_NEWS = {
  "updatedAt": "2026-12-12T08:39:51.238Z",
  "items": [
    {
      "time": "16:54",
      "title": "山に遺体 大学生は不明直後死亡か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605978?source=rss",
      "publishedAt": "2026-12-12T07:54:21.000Z",
      "xQuery": "山に遺体 大学生は不明直後死亡か"
    },
    {
      "time": "15:11",
      "title": "医療費 3割負担へ段階的拡大案",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605961?source=rss",
      "publishedAt": "2026-12-12T06:11:15.000Z",
      "xQuery": "医療費 3割負担へ段階的拡大案"
    },
    {
      "time": "17:26",
      "title": "足立区の住宅に外傷ある女性遺体",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605982?source=rss",
      "publishedAt": "2026-12-12T08:26:55.000Z",
      "xQuery": "足立区の住宅に外傷ある女性遺体"
    },
    {
      "time": "16:50",
      "title": "子の体に複数あざ IgA血管炎とは",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605975?source=rss",
      "publishedAt": "2026-12-12T07:50:06.000Z",
      "xQuery": "子の体に複数あざ IgA血管炎とは"
    },
    {
      "time": "16:58",
      "title": "サウナでととのう 科学で解明へ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605977?source=rss",
      "publishedAt": "2026-12-12T07:58:30.000Z",
      "xQuery": "サウナでととのう 科学で解明へ"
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
