window.LUS_X_NEWS = {
  "updatedAt": "2027-01-01T02:36:09.133Z",
  "items": [
    {
      "time": "11:13",
      "title": "元日に妻子4人失った44歳 歌う今",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608424?source=rss",
      "publishedAt": "2027-01-01T02:13:11.000Z",
      "xQuery": "元日に妻子4人失った44歳 歌う今"
    },
    {
      "time": "10:31",
      "title": "習氏 新年演説で台湾側に呼びかけ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608420?source=rss",
      "publishedAt": "2027-01-01T01:31:16.000Z",
      "xQuery": "習氏 新年演説で台湾側に呼びかけ"
    },
    {
      "time": "10:24",
      "title": "年賀状の元日配達 3億通下回る",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608418?source=rss",
      "publishedAt": "2027-01-01T01:24:21.000Z",
      "xQuery": "年賀状の元日配達 3億通下回る"
    },
    {
      "time": "09:46",
      "title": "こどもNISAスタート 年間60万円",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608413?source=rss",
      "publishedAt": "2027-01-01T00:46:09.000Z",
      "xQuery": "こどもNISAスタート 年間60万円"
    },
    {
      "time": "10:05",
      "title": "ボウリング場 喉痛み訴え12人搬送",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6608417?source=rss",
      "publishedAt": "2027-01-01T01:05:38.000Z",
      "xQuery": "ボウリング場 喉痛み訴え12人搬送"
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
