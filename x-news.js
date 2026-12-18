window.LUS_X_NEWS = {
  "updatedAt": "2026-12-18T08:36:28.361Z",
  "items": [
    {
      "time": "16:52",
      "title": "新たな安保3文書 政府が閣議決定",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606707?source=rss",
      "publishedAt": "2026-12-18T07:52:50.000Z",
      "xQuery": "新たな安保3文書 政府が閣議決定"
    },
    {
      "time": "14:10",
      "title": "本田航空 3人死亡の事故を謝罪",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606692?source=rss",
      "publishedAt": "2026-12-18T05:10:58.000Z",
      "xQuery": "本田航空 3人死亡の事故を謝罪"
    },
    {
      "time": "17:00",
      "title": "関東に雪予報 都心で積雪の可能性",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606708?source=rss",
      "publishedAt": "2026-12-18T08:00:14.000Z",
      "xQuery": "関東に雪予報 都心で積雪の可能性"
    },
    {
      "time": "16:38",
      "title": "ソニー生命 新たな金銭詐取が判明",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606699?source=rss",
      "publishedAt": "2026-12-18T07:38:47.000Z",
      "xQuery": "ソニー生命 新たな金銭詐取が判明"
    },
    {
      "time": "16:43",
      "title": "置き配盗難は原則補償せず 国指針",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606705?source=rss",
      "publishedAt": "2026-12-18T07:43:16.000Z",
      "xQuery": "置き配盗難は原則補償せず 国指針"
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
