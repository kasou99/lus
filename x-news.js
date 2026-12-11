window.LUS_X_NEWS = {
  "updatedAt": "2026-12-11T09:14:35.297Z",
  "items": [
    {
      "time": "18:11",
      "title": "13-14日 九州など警報級大雨恐れ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605871?source=rss",
      "publishedAt": "2026-12-11T09:11:11.000Z",
      "xQuery": "13-14日 九州など警報級大雨恐れ"
    },
    {
      "time": "17:34",
      "title": "小型機不明 破片のようなもの発見",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605869?source=rss",
      "publishedAt": "2026-12-11T08:34:42.000Z",
      "xQuery": "小型機不明 破片のようなもの発見"
    },
    {
      "time": "16:53",
      "title": "楽天証券 漏洩で見舞金2000円相当",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605864?source=rss",
      "publishedAt": "2026-12-11T07:53:20.000Z",
      "xQuery": "楽天証券 漏洩で見舞金2000円相当"
    },
    {
      "time": "16:00",
      "title": "大量の懸賞品が未発送 講談社謝罪",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605852?source=rss",
      "publishedAt": "2026-12-11T07:00:11.000Z",
      "xQuery": "大量の懸賞品が未発送 講談社謝罪"
    },
    {
      "time": "17:42",
      "title": "ニホンザルの「パンチくん」死ぬ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605870?source=rss",
      "publishedAt": "2026-12-11T08:42:44.000Z",
      "xQuery": "ニホンザルの「パンチくん」死ぬ"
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
