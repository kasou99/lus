window.LUS_X_NEWS = {
  "updatedAt": "2026-12-22T06:18:18.516Z",
  "items": [
    {
      "time": "14:29",
      "title": "防衛相「3通で想像つきますか」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607183?source=rss",
      "publishedAt": "2026-12-22T05:29:48.000Z",
      "xQuery": "防衛相「3通で想像つきますか」"
    },
    {
      "time": "14:15",
      "title": "防衛省SDA衛星 来年2月打ち上げ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607182?source=rss",
      "publishedAt": "2026-12-22T05:15:48.000Z",
      "xQuery": "防衛省SDA衛星 来年2月打ち上げ"
    },
    {
      "time": "13:50",
      "title": "1/3新横浜行き最終のぞみ追加運転",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607179?source=rss",
      "publishedAt": "2026-12-22T04:50:41.000Z",
      "xQuery": "1/3新横浜行き最終のぞみ追加運転"
    },
    {
      "time": "12:04",
      "title": "多胎育児に悩み 交流会で思い吐露",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607166?source=rss",
      "publishedAt": "2026-12-22T03:04:40.000Z",
      "xQuery": "多胎育児に悩み 交流会で思い吐露"
    },
    {
      "time": "14:49",
      "title": "ゾンビたばこ若者に蔓延懸念 沖縄",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607184?source=rss",
      "publishedAt": "2026-12-22T05:49:11.000Z",
      "xQuery": "ゾンビたばこ若者に蔓延懸念 沖縄"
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
