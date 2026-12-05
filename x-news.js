window.LUS_X_NEWS = {
  "updatedAt": "2026-12-05T02:15:37.538Z",
  "items": [
    {
      "time": "10:37",
      "title": "核禁条約の再検討会議 宣言採択",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605102?source=rss",
      "publishedAt": "2026-12-05T01:37:28.000Z",
      "xQuery": "核禁条約の再検討会議 宣言採択"
    },
    {
      "time": "08:32",
      "title": "高市氏への個人献金 3年で3.5倍に",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605091?source=rss",
      "publishedAt": "2026-12-04T23:32:48.000Z",
      "xQuery": "高市氏への個人献金 3年で3.5倍に"
    },
    {
      "time": "09:24",
      "title": "NVIDIA 四半期報告書の提出延期",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605096?source=rss",
      "publishedAt": "2026-12-05T00:24:03.000Z",
      "xQuery": "NVIDIA 四半期報告書の提出延期"
    },
    {
      "time": "09:39",
      "title": "米戦闘機 ホルムズ海峡付近で墜落",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605099?source=rss",
      "publishedAt": "2026-12-05T00:39:15.000Z",
      "xQuery": "米戦闘機 ホルムズ海峡付近で墜落"
    },
    {
      "time": "09:51",
      "title": "香港政府 日本歌手の出演巡り圧力",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6605097?source=rss",
      "publishedAt": "2026-12-05T00:51:08.000Z",
      "xQuery": "香港政府 日本歌手の出演巡り圧力"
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
