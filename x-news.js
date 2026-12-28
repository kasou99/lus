window.LUS_X_NEWS = {
  "updatedAt": "2026-12-28T08:15:38.052Z",
  "items": [
    {
      "time": "16:46",
      "title": "米軍がキューバに精密攻撃を実施",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607939?source=rss",
      "publishedAt": "2026-12-28T07:46:20.000Z",
      "xQuery": "米軍がキューバに精密攻撃を実施"
    },
    {
      "time": "15:34",
      "title": "関氏が辞任 地元「みっともない」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607924?source=rss",
      "publishedAt": "2026-12-28T06:34:10.000Z",
      "xQuery": "関氏が辞任 地元「みっともない」"
    },
    {
      "time": "15:18",
      "title": "LNG船の国内建造再開へ 国が支援",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607919?source=rss",
      "publishedAt": "2026-12-28T06:18:35.000Z",
      "xQuery": "LNG船の国内建造再開へ 国が支援"
    },
    {
      "time": "15:11",
      "title": "植松聖死刑囚 最期まで持論曲げず",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607917?source=rss",
      "publishedAt": "2026-12-28T06:11:03.000Z",
      "xQuery": "植松聖死刑囚 最期まで持論曲げず"
    },
    {
      "time": "15:34",
      "title": "イオンネットスーパー 利用停止",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607925?source=rss",
      "publishedAt": "2026-12-28T06:34:09.000Z",
      "xQuery": "イオンネットスーパー 利用停止"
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
