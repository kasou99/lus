window.LUS_X_NEWS = {
  "updatedAt": "2026-12-07T01:39:23.653Z",
  "items": [
    {
      "time": "08:10",
      "title": "イオン熊本爆発 ガス遮断不作動か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605319?source=rss",
      "publishedAt": "2026-12-06T23:10:49.000Z",
      "xQuery": "イオン熊本爆発 ガス遮断不作動か"
    },
    {
      "time": "07:53",
      "title": "墜落機は別米機が誤って捕捉 米軍",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605315?source=rss",
      "publishedAt": "2026-12-06T22:53:37.000Z",
      "xQuery": "墜落機は別米機が誤って捕捉 米軍"
    },
    {
      "time": "08:46",
      "title": "闇サイト「楽天会員情報」流出か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605322?source=rss",
      "publishedAt": "2026-12-06T23:46:10.000Z",
      "xQuery": "闇サイト「楽天会員情報」流出か"
    },
    {
      "time": "09:38",
      "title": "著作権侵害で賠償 自治体で相次ぐ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605326?source=rss",
      "publishedAt": "2026-12-07T00:38:27.000Z",
      "xQuery": "著作権侵害で賠償 自治体で相次ぐ"
    },
    {
      "time": "10:27",
      "title": "制服に「パーカー」各地で導入",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605333?source=rss",
      "publishedAt": "2026-12-07T01:27:07.000Z",
      "xQuery": "制服に「パーカー」各地で導入"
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
