window.LUS_X_NEWS = {
  "updatedAt": "2026-12-27T06:16:13.928Z",
  "items": [
    {
      "time": "14:06",
      "title": "先進医薬品の国内開発製造 支援へ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607783?source=rss",
      "publishedAt": "2026-12-27T05:06:58.000Z",
      "xQuery": "先進医薬品の国内開発製造 支援へ"
    },
    {
      "time": "09:20",
      "title": "特別防衛監察 協力ためらう自衛官",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607754?source=rss",
      "publishedAt": "2026-12-27T00:20:24.000Z",
      "xQuery": "特別防衛監察 協力ためらう自衛官"
    },
    {
      "time": "14:10",
      "title": "16歳で首損傷 後遺症続く41歳の今",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607782?source=rss",
      "publishedAt": "2026-12-27T05:10:35.000Z",
      "xQuery": "16歳で首損傷 後遺症続く41歳の今"
    },
    {
      "time": "12:50",
      "title": "自ら舌を切る方法が拡散 リスクも",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607776?source=rss",
      "publishedAt": "2026-12-27T03:50:09.000Z",
      "xQuery": "自ら舌を切る方法が拡散 リスクも"
    },
    {
      "time": "14:52",
      "title": "ベランダない家 理由は「動線」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607786?source=rss",
      "publishedAt": "2026-12-27T05:52:44.000Z",
      "xQuery": "ベランダない家 理由は「動線」"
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
