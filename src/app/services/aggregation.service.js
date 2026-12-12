(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('AggregationService', [function() {
      return {
        calculateCategoryTotals: function(transactions) {
          var categoryMap = {};
          transactions.forEach(function(t) {
            if (!categoryMap[t.category]) {
              categoryMap[t.category] = {category: t.category, totalAmount: 0, transactionCount: 0};
            }
            categoryMap[t.category].totalAmount += t.amount;
            categoryMap[t.category].transactionCount++;
          });
          var total = Object.keys(categoryMap).reduce(function(sum, key) {
            return sum + categoryMap[key].totalAmount;
          }, 0);
          return Object.keys(categoryMap).map(function(key) {
            var cat = categoryMap[key];
            cat.percentage = total > 0 ? (cat.totalAmount / total * 100).toFixed(2) : 0;
            return cat;
          });
        },
        filterByCard: function(transactions, cardId) {
          return transactions.filter(function(t) { return t.cardId === cardId; });
        },
        filterByCategory: function(transactions, category) {
          return transactions.filter(function(t) { return t.category === category; });
        }
      };
    }]);
})();