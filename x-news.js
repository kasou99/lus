window.LUS_X_NEWS = {
  "updatedAt": "2026-12-14T21:36:29.208Z",
  "items": [
    {
      "time": "06:23",
      "title": "高市氏 中国の地震受け哀悼の書簡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606273?source=rss",
      "publishedAt": "2026-12-14T21:23:54.000Z",
      "xQuery": "高市氏 中国の地震受け哀悼の書簡"
    },
    {
      "time": "23:50",
      "title": "G20開幕 貿易やAI巡る宣言注目",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606271?source=rss",
      "publishedAt": "2026-12-14T14:50:18.000Z",
      "xQuery": "G20開幕 貿易やAI巡る宣言注目"
    },
    {
      "time": "20:58",
      "title": "消費減税の「副作用」業界は不安",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606252?source=rss",
      "publishedAt": "2026-12-14T11:58:57.000Z",
      "xQuery": "消費減税の「副作用」業界は不安"
    },
    {
      "time": "22:22",
      "title": "殺人など10の罪 男に無期懲役求刑",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606263?source=rss",
      "publishedAt": "2026-12-14T13:22:50.000Z",
      "xQuery": "殺人など10の罪 男に無期懲役求刑"
    },
    {
      "time": "20:58",
      "title": "3尉死亡「格闘イベ」と大臣に報告",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606251?source=rss",
      "publishedAt": "2026-12-14T11:58:06.000Z",
      "xQuery": "3尉死亡「格闘イベ」と大臣に報告"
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
