(function() {
  'use strict';
  angular.module('analyticsModule')
    .service('DataAggregationService', ['$filter', 'CategoryClassifierFactory', function($filter, CategoryClassifierFactory) {
      var self = this;
      self.aggregateByMonth = function(transactions) {
        try {
          var monthMap = new Map();
          transactions.forEach(function(txn) {
            var month = $filter('date')(txn.date, 'MMM yyyy');
            if (!monthMap.has(month)) {
              monthMap.set(month, {month: month, totalSpend: 0, transactionCount: 0});
            }
            var monthData = monthMap.get(month);
            monthData.totalSpend += txn.amount;
            monthData.transactionCount++;
          });
          return Array.from(monthMap.values()).sort(function(a, b) {
            return new Date(a.month) - new Date(b.month);
          });
        } catch (e) {
          return [];
        }
      };
      self.aggregateByCategory = function(transactions) {
        try {
          var categoryMap = new Map();
          var totalSpend = 0;
          transactions.forEach(function(txn) {
            var category = CategoryClassifierFactory.classifyCategory(txn);
            if (!categoryMap.has(category)) {
              categoryMap.set(category, {category: category, totalSpend: 0});
            }
            var categoryData = categoryMap.get(category);
            categoryData.totalSpend += txn.amount;
            totalSpend += txn.amount;
          });
          var result = Array.from(categoryMap.values());
          result.forEach(function(item) {
            item.percentage = totalSpend > 0 ? (item.totalSpend / totalSpend * 100) : 0;
          });
          return result.sort(function(a, b) { return b.totalSpend - a.totalSpend; });
        } catch (e) {
          return [];
        }
      };
    }]);
})();