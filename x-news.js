window.LUS_X_NEWS = {
  "updatedAt": "2026-12-01T12:23:01.106Z",
  "items": [
    {
      "time": "18:02",
      "title": "日産元代表取締役 一部有罪確定へ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604698?source=rss",
      "publishedAt": "2026-12-01T09:02:08.000Z",
      "xQuery": "日産元代表取締役 一部有罪確定へ"
    },
    {
      "time": "19:42",
      "title": "20代女性殺害疑いで男を逮捕 千葉",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604710?source=rss",
      "publishedAt": "2026-12-01T10:42:08.000Z",
      "xQuery": "20代女性殺害疑いで男を逮捕 千葉"
    },
    {
      "time": "20:56",
      "title": "馬喰町駅で15分物色か 逮捕の男",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604714?source=rss",
      "publishedAt": "2026-12-01T11:56:31.000Z",
      "xQuery": "馬喰町駅で15分物色か 逮捕の男"
    },
    {
      "time": "18:54",
      "title": "中国 日本人のビザ免除を2年延長",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604706?source=rss",
      "publishedAt": "2026-12-01T09:54:12.000Z",
      "xQuery": "中国 日本人のビザ免除を2年延長"
    },
    {
      "time": "19:09",
      "title": "重体の母 ベビーカーの子守ったか",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6604708?source=rss",
      "publishedAt": "2026-12-01T10:09:26.000Z",
      "xQuery": "重体の母 ベビーカーの子守ったか"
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
