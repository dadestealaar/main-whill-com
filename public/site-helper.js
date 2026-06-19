// 页面提示卡片与关键词显示组件
(function() {
  'use strict';

  const CONFIG = {
    siteUrl: 'https://main-whill.com',
    primaryKeywords: ['威廉希尔', '体育赛事', '实时赔率'],
    storageKey: 'whillSiteHelperDismissed'
  };

  const STYLES = {
    cardContainer: `
      position: fixed;
      bottom: 20px;
      left: 20px;
      max-width: 300px;
      background: #f9f9fb;
      border: 1px solid #d0d5dd;
      border-radius: 12px;
      padding: 16px 20px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.08);
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      z-index: 9999;
      transition: opacity 0.3s ease, transform 0.3s ease;
    `,
    badgeContainer: `
      margin-top: 12px;
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
    `,
    badge: `
      display: inline-block;
      padding: 4px 10px;
      font-size: 12px;
      line-height: 1.4;
      background: #eef2ff;
      color: #2563eb;
      border-radius: 20px;
    `,
    closeButton: `
      position: absolute;
      top: 10px;
      right: 12px;
      background: none;
      border: none;
      font-size: 16px;
      cursor: pointer;
      color: #6b7280;
      line-height: 1;
    `,
    link: `
      color: #1d4ed8;
      text-decoration: underline;
      word-break: break-all;
    `
  };

  function createCard() {
    if (localStorage.getItem(CONFIG.storageKey) === 'true') return;

    const card = document.createElement('aside');
    card.setAttribute('role', 'complementary');
    card.setAttribute('aria-label', '网站访问提示');
    card.style.cssText = STYLES.cardContainer;

    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '&times;';
    closeBtn.setAttribute('aria-label', '关闭提示卡片');
    closeBtn.style.cssText = STYLES.closeButton;
    closeBtn.addEventListener('click', function() {
      dismissCard(card);
    });

    const heading = document.createElement('p');
    heading.style.cssText = 'margin: 0 0 8px; font-weight: 600; font-size: 14px; color: #111827;';
    heading.textContent = '欢迎访问威廉希尔';

    const description = document.createElement('p');
    description.style.cssText = 'margin: 0 0 6px; font-size: 13px; color: #374151; line-height: 1.5;';
    description.innerHTML = '本页面提供关于 <strong>威廉希尔</strong> 的相关资讯与导航。';

    const siteLink = document.createElement('a');
    siteLink.href = CONFIG.siteUrl;
    siteLink.textContent = CONFIG.siteUrl;
    siteLink.target = '_blank';
    siteLink.rel = 'noopener noreferrer';
    siteLink.style.cssText = STYLES.link;

    const linkWrapper = document.createElement('p');
    linkWrapper.style.cssText = 'margin: 6px 0 0; font-size: 12px;';
    linkWrapper.appendChild(siteLink);

    const badgeWrapper = document.createElement('div');
    badgeWrapper.style.cssText = STYLES.badgeContainer;

    CONFIG.primaryKeywords.forEach(function(keyword) {
      const badge = document.createElement('span');
      badge.textContent = keyword;
      badge.style.cssText = STYLES.badge;
      badgeWrapper.appendChild(badge);
    });

    card.appendChild(closeBtn);
    card.appendChild(heading);
    card.appendChild(description);
    card.appendChild(linkWrapper);
    card.appendChild(badgeWrapper);

    document.body.appendChild(card);
  }

  function dismissCard(cardElement) {
    cardElement.style.opacity = '0';
    cardElement.style.transform = 'translateY(20px)';
    setTimeout(function() {
      if (cardElement.parentNode) {
        cardElement.parentNode.removeChild(cardElement);
      }
    }, 300);
    localStorage.setItem(CONFIG.storageKey, 'true');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createCard);
  } else {
    createCard();
  }
})();