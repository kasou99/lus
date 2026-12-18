window.LUS_X_NEWS = {
  "updatedAt": "2026-12-18T03:12:04.936Z",
  "items": [
    {
      "time": "11:59",
      "title": "日銀 政策金利1.5%に引き上げへ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606671?source=rss",
      "publishedAt": "2026-12-18T02:59:33.000Z",
      "xQuery": "日銀 政策金利1.5%に引き上げへ"
    },
    {
      "time": "11:00",
      "title": "電子記録提出巡る起訴 取り消しへ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606660?source=rss",
      "publishedAt": "2026-12-18T02:00:48.000Z",
      "xQuery": "電子記録提出巡る起訴 取り消しへ"
    },
    {
      "time": "11:53",
      "title": "20日から関東で雪予報 寒暖差注意",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606665?source=rss",
      "publishedAt": "2026-12-18T02:53:38.000Z",
      "xQuery": "20日から関東で雪予報 寒暖差注意"
    },
    {
      "time": "11:32",
      "title": "小泉防衛相「3回の報告はメール」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606663?source=rss",
      "publishedAt": "2026-12-18T02:32:33.000Z",
      "xQuery": "小泉防衛相「3回の報告はメール」"
    },
    {
      "time": "11:30",
      "title": "避難所「TKBB」48h以内に確保へ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606662?source=rss",
      "publishedAt": "2026-12-18T02:30:17.000Z",
      "xQuery": "避難所「TKBB」48h以内に確保へ"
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
