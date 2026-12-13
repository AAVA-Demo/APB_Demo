(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('AnalyticsCalculatorFactory', ['CategoryService', function(CategoryService) {
      return {
        calculateAnalytics: function(transactions) {
          if (!transactions || transactions.length === 0) {
            return {
              categorySpending: [],
              monthlyTrend: [],
              cardWiseSpending: []
            };
          }
          const categoryMap = {};
          const monthlyMap = {};
          const cardMap = {};
          let totalSpend = 0;
          transactions.forEach(function(txn) {
            const amount = txn.amount || 0;
            totalSpend += amount;
            const category = CategoryService.classifyTransaction(txn);
            if (!categoryMap[category]) {
              categoryMap[category] = { category: category, amount: 0, count: 0 };
            }
            categoryMap[category].amount += amount;
            categoryMap[category].count += 1;
            const month = txn.transactionDate ? txn.transactionDate.substring(0, 7) : 'Unknown';
            if (!monthlyMap[month]) {
              monthlyMap[month] = { month: month, totalSpend: 0 };
            }
            monthlyMap[month].totalSpend += amount;
            const cardId = txn.cardId || 'Unknown';
            if (!cardMap[cardId]) {
              cardMap[cardId] = { cardId: cardId, cardName: txn.cardName || cardId, totalSpend: 0 };
            }
            cardMap[cardId].totalSpend += amount;
          });
          const categorySpending = Object.values(categoryMap).map(function(cat) {
            cat.percentage = totalSpend > 0 ? ((cat.amount / totalSpend) * 100).toFixed(2) : 0;
            return cat;
          });
          const monthlyTrend = Object.values(monthlyMap).sort(function(a, b) {
            return a.month.localeCompare(b.month);
          });
          const cardWiseSpending = Object.values(cardMap);
          return {
            categorySpending: categorySpending,
            monthlyTrend: monthlyTrend,
            cardWiseSpending: cardWiseSpending
          };
        }
      };
    }]);
})();