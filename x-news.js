window.LUS_X_NEWS = {
  "updatedAt": "2026-12-08T12:16:57.682Z",
  "items": [
    {
      "time": "19:18",
      "title": "陸尉死亡 精神力鍛える訓練と供述",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605501?source=rss",
      "publishedAt": "2026-12-08T10:18:07.000Z",
      "xQuery": "陸尉死亡 精神力鍛える訓練と供述"
    },
    {
      "time": "19:37",
      "title": "9日一気に冬の寒さ 服装選び注意",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605503?source=rss",
      "publishedAt": "2026-12-08T10:37:22.000Z",
      "xQuery": "9日一気に冬の寒さ 服装選び注意"
    },
    {
      "time": "20:46",
      "title": "仏で同性婚 家裁の有効判断に喜び",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605510?source=rss",
      "publishedAt": "2026-12-08T11:46:13.000Z",
      "xQuery": "仏で同性婚 家裁の有効判断に喜び"
    },
    {
      "time": "20:53",
      "title": "マンション火災 4階から落ち死亡",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605512?source=rss",
      "publishedAt": "2026-12-08T11:53:20.000Z",
      "xQuery": "マンション火災 4階から落ち死亡"
    },
    {
      "time": "19:36",
      "title": "ご当地Suicaを3県で導入へ JR東",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605504?source=rss",
      "publishedAt": "2026-12-08T10:36:46.000Z",
      "xQuery": "ご当地Suicaを3県で導入へ JR東"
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
