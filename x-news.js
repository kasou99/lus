window.LUS_X_NEWS = {
  "updatedAt": "2026-12-23T21:35:22.392Z",
  "items": [
    {
      "time": "23:12",
      "title": "臨時国会 政府提出法案が全て成立",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607378?source=rss",
      "publishedAt": "2026-12-23T14:12:55.000Z",
      "xQuery": "臨時国会 政府提出法案が全て成立"
    },
    {
      "time": "23:36",
      "title": "京成事故 脱線はトンネルで発生か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607380?source=rss",
      "publishedAt": "2026-12-23T14:36:57.000Z",
      "xQuery": "京成事故 脱線はトンネルで発生か"
    },
    {
      "time": "17:22",
      "title": "ジープ約2万台リコール 発火恐れ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607335?source=rss",
      "publishedAt": "2026-12-23T08:22:52.000Z",
      "xQuery": "ジープ約2万台リコール 発火恐れ"
    },
    {
      "time": "23:17",
      "title": "Apple天気予報は無許可か 気象庁",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607379?source=rss",
      "publishedAt": "2026-12-23T14:17:38.000Z",
      "xQuery": "Apple天気予報は無許可か 気象庁"
    },
    {
      "time": "23:00",
      "title": "KFC 最大1745万人分の情報流出か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607376?source=rss",
      "publishedAt": "2026-12-23T14:00:13.000Z",
      "xQuery": "KFC 最大1745万人分の情報流出か"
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
