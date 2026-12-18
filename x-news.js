window.LUS_X_NEWS = {
  "updatedAt": "2026-12-18T09:36:28.258Z",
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
      "time": "17:51",
      "title": "48歳の婚活 アプリでなく対面の訳",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606719?source=rss",
      "publishedAt": "2026-12-18T08:51:03.000Z",
      "xQuery": "48歳の婚活 アプリでなく対面の訳"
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
      "time": "17:20",
      "title": "高校生ら20人死傷 バス運転手起訴",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606709?source=rss",
      "publishedAt": "2026-12-18T08:20:18.000Z",
      "xQuery": "高校生ら20人死傷 バス運転手起訴"
    },
    {
      "time": "17:59",
      "title": "池から骨 別事件の遺体とDNA一致",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606720?source=rss",
      "publishedAt": "2026-12-18T08:59:45.000Z",
      "xQuery": "池から骨 別事件の遺体とDNA一致"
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
