window.LUS_X_NEWS = {
  "updatedAt": "2026-12-22T09:35:02.510Z",
  "items": [
    {
      "time": "16:52",
      "title": "イスラエル首相 米大統領と会談へ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607199?source=rss",
      "publishedAt": "2026-12-22T07:52:14.000Z",
      "xQuery": "イスラエル首相 米大統領と会談へ"
    },
    {
      "time": "18:32",
      "title": "中国人患者に差別的質問 賠償命令",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607222?source=rss",
      "publishedAt": "2026-12-22T09:32:08.000Z",
      "xQuery": "中国人患者に差別的質問 賠償命令"
    },
    {
      "time": "15:35",
      "title": "児童8人殺害しようとした動機語る",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607188?source=rss",
      "publishedAt": "2026-12-22T06:35:12.000Z",
      "xQuery": "児童8人殺害しようとした動機語る"
    },
    {
      "time": "17:13",
      "title": "ダイハツ 軽初の本格HVを投入へ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607205?source=rss",
      "publishedAt": "2026-12-22T08:13:35.000Z",
      "xQuery": "ダイハツ 軽初の本格HVを投入へ"
    },
    {
      "time": "17:50",
      "title": "Nature論文撤回 研究で6歳死亡か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607211?source=rss",
      "publishedAt": "2026-12-22T08:50:00.000Z",
      "xQuery": "Nature論文撤回 研究で6歳死亡か"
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
