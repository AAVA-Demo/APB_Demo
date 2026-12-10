(function() {
  'use strict';
  angular.module('creditCardApp').service('AnalyticsService', [function() {
    const self = this;
    self.processCategorySpend = function(transactions) {
      const categoryMap = new Map();
      transactions.forEach(t => {
        const current = categoryMap.get(t.category) || 0;
        categoryMap.set(t.category, current + t.amount);
      });
      return Array.from(categoryMap, ([category, totalAmount]) => ({category, totalAmount}));
    };
    self.processMonthlyTrend = function(transactions) {
      const monthMap = new Map();
      transactions.forEach(t => {
        const month = t.date.getFullYear() + '-' + String(t.date.getMonth() + 1).padStart(2, '0');
        const current = monthMap.get(month) || 0;
        monthMap.set(month, current + t.amount);
      });
      return Array.from(monthMap, ([month, totalSpend]) => ({month, totalSpend})).sort((a, b) => a.month.localeCompare(b.month));
    };
    self.processCardSpend = function(transactions, cards) {
      const cardMap = new Map();
      transactions.forEach(t => {
        const current = cardMap.get(t.cardId) || 0;
        cardMap.set(t.cardId, current + t.amount);
      });
      return Array.from(cardMap, ([cardId, totalSpend]) => {
        const card = cards.find(c => c.cardId === cardId);
        return {cardId, cardName: card ? card.cardName : cardId, totalSpend};
      });
    };
  }]);
})();