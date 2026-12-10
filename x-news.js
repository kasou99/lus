window.LUS_X_NEWS = {
  "updatedAt": "2026-12-10T01:44:49.699Z",
  "items": [
    {
      "time": "07:29",
      "title": "安保関連費「GDP比3%」の方針",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605657?source=rss",
      "publishedAt": "2026-12-09T22:29:09.000Z",
      "xQuery": "安保関連費「GDP比3%」の方針"
    },
    {
      "time": "10:10",
      "title": "拘束記者の母 息子に早く会いたい",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605675?source=rss",
      "publishedAt": "2026-12-10T01:10:44.000Z",
      "xQuery": "拘束記者の母 息子に早く会いたい"
    },
    {
      "time": "10:22",
      "title": "日本の水星探査機 欧州機と分離",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605676?source=rss",
      "publishedAt": "2026-12-10T01:22:21.000Z",
      "xQuery": "日本の水星探査機 欧州機と分離"
    },
    {
      "time": "09:56",
      "title": "ホンダ社長に40代 約半世紀ぶり",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605673?source=rss",
      "publishedAt": "2026-12-10T00:56:25.000Z",
      "xQuery": "ホンダ社長に40代 約半世紀ぶり"
    },
    {
      "time": "09:13",
      "title": "NVIDIAフアン氏 基本給年1ドルに",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605667?source=rss",
      "publishedAt": "2026-12-10T00:13:08.000Z",
      "xQuery": "NVIDIAフアン氏 基本給年1ドルに"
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
