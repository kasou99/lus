window.LUS_X_NEWS = {
  "updatedAt": "2026-12-15T07:40:25.037Z",
  "items": [
    {
      "time": "15:56",
      "title": "日米中首脳が貿易巡り応酬 G20",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606329?source=rss",
      "publishedAt": "2026-12-15T06:56:24.000Z",
      "xQuery": "日米中首脳が貿易巡り応酬 G20"
    },
    {
      "time": "15:32",
      "title": "トキエア 民事再生法の適用申請",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606327?source=rss",
      "publishedAt": "2026-12-15T06:32:33.000Z",
      "xQuery": "トキエア 民事再生法の適用申請"
    },
    {
      "time": "16:19",
      "title": "NYの中国人殺害 被告が無罪主張",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606330?source=rss",
      "publishedAt": "2026-12-15T07:19:58.000Z",
      "xQuery": "NYの中国人殺害 被告が無罪主張"
    },
    {
      "time": "16:31",
      "title": "夫婦はねられ 車いす押す妻が重体",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606332?source=rss",
      "publishedAt": "2026-12-15T07:31:25.000Z",
      "xQuery": "夫婦はねられ 車いす押す妻が重体"
    },
    {
      "time": "15:14",
      "title": "人手不足倒産 退職止められぬ中小",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606325?source=rss",
      "publishedAt": "2026-12-15T06:14:08.000Z",
      "xQuery": "人手不足倒産 退職止められぬ中小"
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
