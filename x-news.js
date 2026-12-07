window.LUS_X_NEWS = {
  "updatedAt": "2026-12-07T06:28:07.494Z",
  "items": [
    {
      "time": "13:46",
      "title": "米株の23時間取引開始 活性化狙い",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605351?source=rss",
      "publishedAt": "2026-12-07T04:46:33.000Z",
      "xQuery": "米株の23時間取引開始 活性化狙い"
    },
    {
      "time": "14:37",
      "title": "韓国LGES工場停止 サイバー攻撃",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605357?source=rss",
      "publishedAt": "2026-12-07T05:37:03.000Z",
      "xQuery": "韓国LGES工場停止 サイバー攻撃"
    },
    {
      "time": "14:04",
      "title": "新給付 世帯最大で年間28万円方針",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605354?source=rss",
      "publishedAt": "2026-12-07T05:04:35.000Z",
      "xQuery": "新給付 世帯最大で年間28万円方針"
    },
    {
      "time": "14:04",
      "title": "マンジャロ 韓国人が福岡市に続々",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605355?source=rss",
      "publishedAt": "2026-12-07T05:04:00.000Z",
      "xQuery": "マンジャロ 韓国人が福岡市に続々"
    },
    {
      "time": "14:46",
      "title": "INFOBAR ZERO 予想上回る予約数",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605359?source=rss",
      "publishedAt": "2026-12-07T05:46:50.000Z",
      "xQuery": "INFOBAR ZERO 予想上回る予約数"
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
