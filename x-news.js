window.LUS_X_NEWS = {
  "updatedAt": "2026-12-30T14:35:23.654Z",
  "items": [
    {
      "time": "20:46",
      "title": "米キューバ系住民 期待と不安の声",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608222?source=rss",
      "publishedAt": "2026-12-30T11:46:57.000Z",
      "xQuery": "米キューバ系住民 期待と不安の声"
    },
    {
      "time": "19:22",
      "title": "世田谷殺害26年 墓前で解決願う",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608212?source=rss",
      "publishedAt": "2026-12-30T10:22:55.000Z",
      "xQuery": "世田谷殺害26年 墓前で解決願う"
    },
    {
      "time": "22:06",
      "title": "22日に就任の町長が死去 神奈川県",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608233?source=rss",
      "publishedAt": "2026-12-30T13:06:42.000Z",
      "xQuery": "22日に就任の町長が死去 神奈川県"
    },
    {
      "time": "21:12",
      "title": "メタAI責任者が謝罪 侮蔑的な言葉",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608226?source=rss",
      "publishedAt": "2026-12-30T12:12:59.000Z",
      "xQuery": "メタAI責任者が謝罪 侮蔑的な言葉"
    },
    {
      "time": "22:33",
      "title": "「逆輸入車」が過去最多 品質向上",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608238?source=rss",
      "publishedAt": "2026-12-30T13:33:11.000Z",
      "xQuery": "「逆輸入車」が過去最多 品質向上"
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
