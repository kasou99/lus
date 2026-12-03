window.LUS_X_NEWS = {
  "updatedAt": "2026-12-03T06:56:22.956Z",
  "items": [
    {
      "time": "15:32",
      "title": "柏の夫婦殺害 男に無期懲役判決",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604925?source=rss",
      "publishedAt": "2026-12-03T06:32:58.000Z",
      "xQuery": "柏の夫婦殺害 男に無期懲役判決"
    },
    {
      "time": "14:04",
      "title": "露がウ各地に大規模攻撃 24人死亡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604913?source=rss",
      "publishedAt": "2026-12-03T05:04:46.000Z",
      "xQuery": "露がウ各地に大規模攻撃 24人死亡"
    },
    {
      "time": "15:42",
      "title": "命守るホームドア 現在の設置状況",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604926?source=rss",
      "publishedAt": "2026-12-03T06:42:00.000Z",
      "xQuery": "命守るホームドア 現在の設置状況"
    },
    {
      "time": "15:18",
      "title": "妻遺棄した疑いで逮捕 遺体未発見",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604923?source=rss",
      "publishedAt": "2026-12-03T06:18:40.000Z",
      "xQuery": "妻遺棄した疑いで逮捕 遺体未発見"
    },
    {
      "time": "12:10",
      "title": "つのだじろう氏死去 喉頭がんとは",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604897?source=rss",
      "publishedAt": "2026-12-03T03:10:12.000Z",
      "xQuery": "つのだじろう氏死去 喉頭がんとは"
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
