window.LUS_X_NEWS = {
  "updatedAt": "2026-12-08T03:36:08.413Z",
  "items": [
    {
      "time": "10:11",
      "title": "個人向け社債発行額 初3兆円超え",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605447?source=rss",
      "publishedAt": "2026-12-08T01:11:28.000Z",
      "xQuery": "個人向け社債発行額 初3兆円超え"
    },
    {
      "time": "09:57",
      "title": "消費減税関連法案 野党と隔たり",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605445?source=rss",
      "publishedAt": "2026-12-08T00:57:19.000Z",
      "xQuery": "消費減税関連法案 野党と隔たり"
    },
    {
      "time": "11:23",
      "title": "12月に6日連続で夏日を記録 那覇",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605451?source=rss",
      "publishedAt": "2026-12-08T02:23:19.000Z",
      "xQuery": "12月に6日連続で夏日を記録 那覇"
    },
    {
      "time": "11:36",
      "title": "宮城2遺体 1人遺棄疑いで男再逮捕",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605457?source=rss",
      "publishedAt": "2026-12-08T02:36:38.000Z",
      "xQuery": "宮城2遺体 1人遺棄疑いで男再逮捕"
    },
    {
      "time": "11:26",
      "title": "「私的訓練」隊員死亡 防衛相言及",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605455?source=rss",
      "publishedAt": "2026-12-08T02:26:16.000Z",
      "xQuery": "「私的訓練」隊員死亡 防衛相言及"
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
