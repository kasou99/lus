window.LUS_X_NEWS = {
  "updatedAt": "2026-12-30T23:09:07.871Z",
  "items": [
    {
      "time": "07:36",
      "title": "あす東北や北陸は大雪予報 警戒を",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608252?source=rss",
      "publishedAt": "2026-12-30T22:36:47.000Z",
      "xQuery": "あす東北や北陸は大雪予報 警戒を"
    },
    {
      "time": "20:46",
      "title": "米キューバ系住民 期待と不安の声",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608222?source=rss",
      "publishedAt": "2026-12-30T11:46:57.000Z",
      "xQuery": "米キューバ系住民 期待と不安の声"
    },
    {
      "time": "07:32",
      "title": "私的訓練 OBがシカに違法発砲か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608253?source=rss",
      "publishedAt": "2026-12-30T22:32:12.000Z",
      "xQuery": "私的訓練 OBがシカに違法発砲か"
    },
    {
      "time": "07:43",
      "title": "車3台絡む事故 4歳含む3人が死亡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608254?source=rss",
      "publishedAt": "2026-12-30T22:43:53.000Z",
      "xQuery": "車3台絡む事故 4歳含む3人が死亡"
    },
    {
      "time": "23:10",
      "title": "緑地に無断でドッグラン整備 苦情",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608242?source=rss",
      "publishedAt": "2026-12-30T14:10:48.000Z",
      "xQuery": "緑地に無断でドッグラン整備 苦情"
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
