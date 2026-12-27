window.LUS_X_NEWS = {
  "updatedAt": "2026-12-27T09:35:13.331Z",
  "items": [
    {
      "time": "16:54",
      "title": "能登イエロー 夫婦で過疎地照らす",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607802?source=rss",
      "publishedAt": "2026-12-27T07:54:46.000Z",
      "xQuery": "能登イエロー 夫婦で過疎地照らす"
    },
    {
      "time": "17:04",
      "title": "維新 不同意性交罪の見直しに着手",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607801?source=rss",
      "publishedAt": "2026-12-27T08:04:52.000Z",
      "xQuery": "維新 不同意性交罪の見直しに着手"
    },
    {
      "time": "16:18",
      "title": "橋の欄干にシカはさまる 無事救出",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607794?source=rss",
      "publishedAt": "2026-12-27T07:18:14.000Z",
      "xQuery": "橋の欄干にシカはさまる 無事救出"
    },
    {
      "time": "16:18",
      "title": "国内観光客の京都離れ 変化の兆し",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607793?source=rss",
      "publishedAt": "2026-12-27T07:18:14.000Z",
      "xQuery": "国内観光客の京都離れ 変化の兆し"
    },
    {
      "time": "17:26",
      "title": "全国に2社? にぎわう「羊神社」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607803?source=rss",
      "publishedAt": "2026-12-27T08:26:57.000Z",
      "xQuery": "全国に2社? にぎわう「羊神社」"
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
