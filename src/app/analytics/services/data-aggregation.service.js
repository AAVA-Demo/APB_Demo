(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .service('DataAggregationService', ['$filter', DataAggregationService]);

  function DataAggregationService($filter) {
    var self = this;

    self.aggregateByMonth = function(transactions) {
      var monthMap = new Map();
      transactions.forEach(function(t) {
        var month = $filter('date')(new Date(t.transactionDate), 'yyyy-MM');
        if (!monthMap.has(month)) {
          monthMap.set(month, { month: month, totalSpend: 0, transactionCount: 0 });
        }
        var monthData = monthMap.get(month);
        monthData.totalSpend += t.amount;
        monthData.transactionCount++;
      });
      return Array.from(monthMap.values()).sort(function(a, b) {
        return a.month.localeCompare(b.month);
      });
    };

    self.aggregateByCategory = function(transactions) {
      var categoryMap = new Map();
      var totalAmount = transactions.reduce(function(sum, t) { return sum + t.amount; }, 0);
      transactions.forEach(function(t) {
        if (!categoryMap.has(t.category)) {
          categoryMap.set(t.category, { category: t.category, totalSpend: 0, transactionCount: 0 });
        }
        var catData = categoryMap.get(t.category);
        catData.totalSpend += t.amount;
        catData.transactionCount++;
      });
      var result = Array.from(categoryMap.values());
      result.forEach(function(cat) {
        cat.percentage = totalAmount > 0 ? ((cat.totalSpend / totalAmount) * 100).toFixed(2) : 0;
      });
      return result.sort(function(a, b) { return b.totalSpend - a.totalSpend; });
    };
  }
})();