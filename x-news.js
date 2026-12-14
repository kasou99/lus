window.LUS_X_NEWS = {
  "updatedAt": "2026-12-14T23:11:36.362Z",
  "items": [
    {
      "time": "07:58",
      "title": "ハッカー協力者拘束 日本警察貢献",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606281?source=rss",
      "publishedAt": "2026-12-14T22:58:15.000Z",
      "xQuery": "ハッカー協力者拘束 日本警察貢献"
    },
    {
      "time": "06:51",
      "title": "3尉死亡の私的訓練 別隊員も負傷",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606275?source=rss",
      "publishedAt": "2026-12-14T21:51:52.000Z",
      "xQuery": "3尉死亡の私的訓練 別隊員も負傷"
    },
    {
      "time": "06:23",
      "title": "高市氏 中国の地震受け哀悼の書簡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606273?source=rss",
      "publishedAt": "2026-12-14T21:23:54.000Z",
      "xQuery": "高市氏 中国の地震受け哀悼の書簡"
    },
    {
      "time": "07:34",
      "title": "新潟のトキエア 民事再生法申請へ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606279?source=rss",
      "publishedAt": "2026-12-14T22:34:27.000Z",
      "xQuery": "新潟のトキエア 民事再生法申請へ"
    },
    {
      "time": "07:55",
      "title": "車とトラックが正面衝突 男性死亡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606280?source=rss",
      "publishedAt": "2026-12-14T22:55:10.000Z",
      "xQuery": "車とトラックが正面衝突 男性死亡"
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
