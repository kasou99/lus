window.LUS_X_NEWS = {
  "updatedAt": "2026-12-24T21:35:23.002Z",
  "items": [
    {
      "time": "23:19",
      "title": "特別防衛監察の初期報告 概要判明",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607489?source=rss",
      "publishedAt": "2026-12-24T14:19:49.000Z",
      "xQuery": "特別防衛監察の初期報告 概要判明"
    },
    {
      "time": "23:37",
      "title": "民主改革の会解党へ 離党者相次ぎ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607490?source=rss",
      "publishedAt": "2026-12-24T14:37:22.000Z",
      "xQuery": "民主改革の会解党へ 離党者相次ぎ"
    },
    {
      "time": "06:16",
      "title": "電通過労自殺11年 問題の風化懸念",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607494?source=rss",
      "publishedAt": "2026-12-24T21:16:41.000Z",
      "xQuery": "電通過労自殺11年 問題の風化懸念"
    },
    {
      "time": "23:04",
      "title": "「Qilin」ハッカー逮捕の舞台裏",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607485?source=rss",
      "publishedAt": "2026-12-24T14:04:03.000Z",
      "xQuery": "「Qilin」ハッカー逮捕の舞台裏"
    },
    {
      "time": "23:43",
      "title": "トナカイかと 聖夜にシカが店侵入",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6607491?source=rss",
      "publishedAt": "2026-12-24T14:43:28.000Z",
      "xQuery": "トナカイかと 聖夜にシカが店侵入"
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
