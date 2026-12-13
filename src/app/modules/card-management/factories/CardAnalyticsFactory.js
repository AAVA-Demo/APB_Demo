(function() {
  'use strict';
  angular.module('multiCardManagement')
    .factory('CardAnalyticsFactory', [function() {
      return {
        analyzeCardSpend: function(transactions) {
          if (!transactions || !Array.isArray(transactions) || transactions.length === 0) {
            return {
              cardId: null,
              monthlySpend: 0,
              categoryBreakdown: [],
              utilizationPercentage: 0,
              comparisonRank: 0
            };
          }
          var now = new Date();
          var oneMonthAgo = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());
          var monthlyTransactions = transactions.filter(function(tx) {
            var txDate = new Date(tx.transactionDate);
            return txDate >= oneMonthAgo && txDate <= now;
          });
          var monthlySpend = monthlyTransactions.reduce(function(sum, tx) {
            return sum + (tx.amount || 0);
          }, 0);
          var categoryMap = new Map();
          transactions.forEach(function(tx) {
            var category = tx.category || 'Miscellaneous';
            var amount = tx.amount || 0;
            if (categoryMap.has(category)) {
              categoryMap.set(category, categoryMap.get(category) + amount);
            } else {
              categoryMap.set(category, amount);
            }
          });
          var categoryBreakdown = [];
          categoryMap.forEach(function(amount, category) {
            categoryBreakdown.push({category: category, amount: amount});
          });
          categoryBreakdown.sort(function(a, b) {
            return b.amount - a.amount;
          });
          return {
            cardId: transactions[0].cardId,
            monthlySpend: monthlySpend,
            categoryBreakdown: categoryBreakdown,
            utilizationPercentage: 0,
            comparisonRank: 0
          };
        }
      };
    }]);
})();