window.LUS_X_NEWS = {
  "updatedAt": "2026-12-10T22:36:30.957Z",
  "items": [
    {
      "time": "06:14",
      "title": "イスラエル ネタニヤフ氏が退陣",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605781?source=rss",
      "publishedAt": "2026-12-10T21:14:29.000Z",
      "xQuery": "イスラエル ネタニヤフ氏が退陣"
    },
    {
      "time": "23:37",
      "title": "安保関連費5年総額80兆円超 調整",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605778?source=rss",
      "publishedAt": "2026-12-10T14:37:17.000Z",
      "xQuery": "安保関連費5年総額80兆円超 調整"
    },
    {
      "time": "07:18",
      "title": "就活前倒しへ 選考3月、内定7月に",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605784?source=rss",
      "publishedAt": "2026-12-10T22:18:47.000Z",
      "xQuery": "就活前倒しへ 選考3月、内定7月に"
    },
    {
      "time": "22:46",
      "title": "全銀協 借り入れ情報など流出か",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605772?source=rss",
      "publishedAt": "2026-12-10T13:46:37.000Z",
      "xQuery": "全銀協 借り入れ情報など流出か"
    },
    {
      "time": "23:45",
      "title": "3羽の鳥が「落とし物」 警察保護",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605779?source=rss",
      "publishedAt": "2026-12-10T14:45:52.000Z",
      "xQuery": "3羽の鳥が「落とし物」 警察保護"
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
