(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .factory('CategoryAggregatorFactory', ['SPENDING_CATEGORIES', function(SPENDING_CATEGORIES) {
      return {
        aggregateByCategory: function(transactions) {
          var categoryMap = {};
          SPENDING_CATEGORIES.forEach(function(cat) {
            categoryMap[cat] = {category: cat, totalAmount: 0, transactionCount: 0, percentage: 0};
          });
          var total = 0;
          transactions.forEach(function(t) {
            if (categoryMap[t.category]) {
              categoryMap[t.category].totalAmount += t.amount;
              categoryMap[t.category].transactionCount++;
              total += t.amount;
            }
          });
          var result = [];
          SPENDING_CATEGORIES.forEach(function(cat) {
            var item = categoryMap[cat];
            item.percentage = total > 0 ? (item.totalAmount / total * 100) : 0;
            result.push(item);
          });
          return result;
        }
      };
    }]);
})();