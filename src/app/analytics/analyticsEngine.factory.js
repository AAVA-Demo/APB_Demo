(function() {
  'use strict';
  angular.module('app.analytics')
  .factory('analyticsEngine', [function() {
    const CATEGORIES = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    return {
      aggregateByCategory: function(transactions) {
        const categoryMap = {};
        CATEGORIES.forEach(cat => categoryMap[cat] = 0);
        let total = 0;
        transactions.forEach(txn => {
          if (categoryMap[txn.category] !== undefined) {
            categoryMap[txn.category] += txn.amount;
            total += txn.amount;
          }
        });
        return CATEGORIES.map(cat => ({
          category: cat,
          amount: categoryMap[cat],
          percentage: total > 0 ? (categoryMap[cat] / total * 100).toFixed(2) : 0
        }));
      },
      calculateMonthlyTrends: function(transactions) {
        const monthMap = {};
        transactions.forEach(txn => {
          const month = new Date(txn.date).toISOString().substring(0, 7);
          if (!monthMap[month]) monthMap[month] = 0;
          monthMap[month] += txn.amount;
        });
        return Object.keys(monthMap).sort().map(month => ({
          month: month,
          totalSpend: monthMap[month]
        }));
      },
      aggregateByCard: function(transactions) {
        const cardMap = {};
        transactions.forEach(txn => {
          if (!cardMap[txn.cardId]) {
            cardMap[txn.cardId] = { cardId: txn.cardId, cardName: txn.cardName, amount: 0 };
          }
          cardMap[txn.cardId].amount += txn.amount;
        });
        return Object.values(cardMap);
      }
    };
  }]);
})();