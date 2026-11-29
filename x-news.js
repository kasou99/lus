window.LUS_X_NEWS = {
  "updatedAt": "2026-11-29T08:35:14.993Z",
  "items": [
    {
      "time": "16:51",
      "title": "与野党 消費減税法案巡り攻防激化",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604426?source=rss",
      "publishedAt": "2026-11-29T07:51:14.000Z",
      "xQuery": "与野党 消費減税法案巡り攻防激化"
    },
    {
      "time": "16:13",
      "title": "辺野古転覆 説明会に理事長初出席",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604420?source=rss",
      "publishedAt": "2026-11-29T07:13:48.000Z",
      "xQuery": "辺野古転覆 説明会に理事長初出席"
    },
    {
      "time": "17:01",
      "title": "殴られ男性死亡 肩ぶつかり口論か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604429?source=rss",
      "publishedAt": "2026-11-29T08:01:55.000Z",
      "xQuery": "殴られ男性死亡 肩ぶつかり口論か"
    },
    {
      "time": "16:25",
      "title": "通報後に路上の女性ひかれる 死亡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604423?source=rss",
      "publishedAt": "2026-11-29T07:25:48.000Z",
      "xQuery": "通報後に路上の女性ひかれる 死亡"
    },
    {
      "time": "16:23",
      "title": "「ドパ親」自覚 スマホ離れられず",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604419?source=rss",
      "publishedAt": "2026-11-29T07:23:05.000Z",
      "xQuery": "「ドパ親」自覚 スマホ離れられず"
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
