window.LUS_X_NEWS = {
  "updatedAt": "2026-12-27T03:35:33.348Z",
  "items": [
    {
      "time": "12:11",
      "title": "厳しい寒さ 北陸や岐阜は大雪警戒",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607773?source=rss",
      "publishedAt": "2026-12-27T03:11:34.000Z",
      "xQuery": "厳しい寒さ 北陸や岐阜は大雪警戒"
    },
    {
      "time": "11:41",
      "title": "新聞販売店火事 焼け跡から2遺体",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607771?source=rss",
      "publishedAt": "2026-12-27T02:41:19.000Z",
      "xQuery": "新聞販売店火事 焼け跡から2遺体"
    },
    {
      "time": "11:09",
      "title": "バスがマンションに突っ込む 神戸",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607767?source=rss",
      "publishedAt": "2026-12-27T02:09:34.000Z",
      "xQuery": "バスがマンションに突っ込む 神戸"
    },
    {
      "time": "11:17",
      "title": "車とロードバイク衝突 男性死亡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607769?source=rss",
      "publishedAt": "2026-12-27T02:17:27.000Z",
      "xQuery": "車とロードバイク衝突 男性死亡"
    },
    {
      "time": "12:25",
      "title": "週1朝礼4h 企業が目指す「昭和」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607774?source=rss",
      "publishedAt": "2026-12-27T03:25:32.000Z",
      "xQuery": "週1朝礼4h 企業が目指す「昭和」"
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
