(function() {
  'use strict';
  angular.module('creditCardApp').service('DataAggregationService', ['$cacheFactory', function($cacheFactory) {
    var self = this;
    var cache = $cacheFactory('aggregationCache');
    self.aggregateByCategory = function(transactions) {
      var cacheKey = 'categoryAgg_' + transactions.length;
      var cached = cache.get(cacheKey);
      if (cached) return cached;
      var categoryMap = {};
      var total = 0;
      transactions.forEach(function(txn) {
        var cat = txn.category || 'Miscellaneous';
        if (!categoryMap[cat]) {
          categoryMap[cat] = { category: cat, totalAmount: 0, transactionCount: 0 };
        }
        categoryMap[cat].totalAmount += txn.amount;
        categoryMap[cat].transactionCount++;
        total += txn.amount;
      });
      var result = Object.keys(categoryMap).map(function(key) {
        var item = categoryMap[key];
        item.percentage = total > 0 ? (item.totalAmount / total * 100).toFixed(2) : 0;
        return item;
      });
      cache.put(cacheKey, result);
      return result;
    };
    self.aggregateMonthlyTrends = function(transactions) {
      var monthMap = {};
      transactions.forEach(function(txn) {
        var date = new Date(txn.date);
        var key = date.getFullYear() + '-' + (date.getMonth() + 1);
        if (!monthMap[key]) {
          monthMap[key] = { month: date.toLocaleString('default', { month: 'short' }), year: date.getFullYear(), totalSpend: 0, transactions: [] };
        }
        monthMap[key].totalSpend += txn.amount;
        monthMap[key].transactions.push(txn);
      });
      return Object.keys(monthMap).map(function(key) {
        var item = monthMap[key];
        item.categoryBreakdown = self.aggregateByCategory(item.transactions);
        delete item.transactions;
        return item;
      });
    };
  }]);
})();