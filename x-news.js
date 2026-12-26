window.LUS_X_NEWS = {
  "updatedAt": "2026-12-26T09:35:03.745Z",
  "items": [
    {
      "time": "18:05",
      "title": "日本海側中心に大雪 交通情報など",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607694?source=rss",
      "publishedAt": "2026-12-26T09:05:34.000Z",
      "xQuery": "日本海側中心に大雪 交通情報など"
    },
    {
      "time": "17:32",
      "title": "イラン国会議長 中国との結束強調",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607687?source=rss",
      "publishedAt": "2026-12-26T08:32:07.000Z",
      "xQuery": "イラン国会議長 中国との結束強調"
    },
    {
      "time": "17:12",
      "title": "米の半導体規制案 中国が報復表明",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607684?source=rss",
      "publishedAt": "2026-12-26T08:12:43.000Z",
      "xQuery": "米の半導体規制案 中国が報復表明"
    },
    {
      "time": "18:11",
      "title": "男児が側溝で見つかる 意識不明",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607695?source=rss",
      "publishedAt": "2026-12-26T09:11:54.000Z",
      "xQuery": "男児が側溝で見つかる 意識不明"
    },
    {
      "time": "16:28",
      "title": "校長らが4600万円穴埋め 疑問の声",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607683?source=rss",
      "publishedAt": "2026-12-26T07:28:46.000Z",
      "xQuery": "校長らが4600万円穴埋め 疑問の声"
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
