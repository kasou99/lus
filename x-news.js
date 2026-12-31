window.LUS_X_NEWS = {
  "updatedAt": "2026-12-31T13:35:53.076Z",
  "items": [
    {
      "time": "20:10",
      "title": "北海道から北陸 警報級の大雪恐れ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608348?source=rss",
      "publishedAt": "2026-12-31T11:10:02.000Z",
      "xQuery": "北海道から北陸 警報級の大雪恐れ"
    },
    {
      "time": "21:37",
      "title": "JR西 1日は特急など計画運休発表",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608362?source=rss",
      "publishedAt": "2026-12-31T12:37:11.000Z",
      "xQuery": "JR西 1日は特急など計画運休発表"
    },
    {
      "time": "22:10",
      "title": "海外首脳に高市氏騙る偽連絡 確認",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608364?source=rss",
      "publishedAt": "2026-12-31T13:10:36.000Z",
      "xQuery": "海外首脳に高市氏騙る偽連絡 確認"
    },
    {
      "time": "18:47",
      "title": "09年以降生まれにたばこ売らず 英",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608332?source=rss",
      "publishedAt": "2026-12-31T09:47:55.000Z",
      "xQuery": "09年以降生まれにたばこ売らず 英"
    },
    {
      "time": "17:54",
      "title": "融解する氷河 姿を現す貴重な遺物",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608323?source=rss",
      "publishedAt": "2026-12-31T08:54:48.000Z",
      "xQuery": "融解する氷河 姿を現す貴重な遺物"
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
