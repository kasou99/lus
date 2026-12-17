window.LUS_X_NEWS = {
  "updatedAt": "2026-12-17T07:35:32.766Z",
  "items": [
    {
      "time": "15:00",
      "title": "防衛相「責任逃れるつもりない」",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606565?source=rss",
      "publishedAt": "2026-12-17T06:00:52.000Z",
      "xQuery": "防衛相「責任逃れるつもりない」"
    },
    {
      "time": "15:54",
      "title": "個人金融資産 2522兆円で過去最高",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606572?source=rss",
      "publishedAt": "2026-12-17T06:54:57.000Z",
      "xQuery": "個人金融資産 2522兆円で過去最高"
    },
    {
      "time": "16:06",
      "title": "5歳児が餓死「ママ友」に賠償命令",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606574?source=rss",
      "publishedAt": "2026-12-17T07:06:19.000Z",
      "xQuery": "5歳児が餓死「ママ友」に賠償命令"
    },
    {
      "time": "15:23",
      "title": "明治 来年2月から100品値上げへ",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606566?source=rss",
      "publishedAt": "2026-12-17T06:23:07.000Z",
      "xQuery": "明治 来年2月から100品値上げへ"
    },
    {
      "time": "11:56",
      "title": "日立企業CM なじみの歌声消える",
      "source": "Yahoo!ニュース",
      "url": "https://news.yahoo.co.jp/pickup/6606543?source=rss",
      "publishedAt": "2026-12-17T02:56:24.000Z",
      "xQuery": "日立企業CM なじみの歌声消える"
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
