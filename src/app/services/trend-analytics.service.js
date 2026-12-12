(function() {
  'use strict';
  angular.module('creditCardApp').service('TrendAnalyticsService', [function() {
    this.calculateTrends = function(cards, transactions) {
      const trendMap = new Map();
      transactions.forEach(txn => {
        const monthKey = txn.date.substring(0, 7);
        const key = txn.cardId + '_' + monthKey;
        if (!trendMap.has(key)) {
          trendMap.set(key, { cardId: txn.cardId, month: monthKey, spend: 0 });
        }
        trendMap.get(key).spend += txn.amount;
      });
      return Array.from(trendMap.values());
    };
    this.calculateCardComparison = function(cards, trends) {
      return cards.map(card => {
        const cardTrends = trends.filter(t => t.cardId === card.cardId);
        const totalSpend = cardTrends.reduce((sum, t) => sum + t.spend, 0);
        const avgMonthlySpend = cardTrends.length > 0 ? totalSpend / cardTrends.length : 0;
        const utilizationPercent = card.creditLimit > 0 ? ((card.creditLimit - card.availableCredit) / card.creditLimit * 100).toFixed(2) : 0;
        return {
          cardId: card.cardId,
          cardNumber: card.cardNumber,
          totalSpend: totalSpend,
          utilizationPercent: parseFloat(utilizationPercent),
          avgMonthlySpend: avgMonthlySpend
        };
      });
    };
  }]);
})();