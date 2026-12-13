(function() {
  'use strict';
  angular.module('creditCardApp').factory('CategoryAggregatorFactory', ['$cacheFactory', function($cacheFactory) {
    var cache = $cacheFactory('categoryCache');
    var CACHE_TTL = 300000;
    function aggregateByCategory(transactions) {
      var cacheKey = 'categoryAgg_' + transactions.length;
      var cached = cache.get(cacheKey);
      if (cached && (Date.now() - cached.timestamp < CACHE_TTL)) {
        return cached.data;
      }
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
      cache.put(cacheKey, { data: result, timestamp: Date.now() });
      return result;
    }
    function aggregateByMonth(transactions) {
      var monthMap = {};
      transactions.forEach(function(txn) {
        var date = new Date(txn.date);
        var monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
        if (!monthMap[monthKey]) {
          monthMap[monthKey] = { month: monthKey, totalSpend: 0, transactions: [] };
        }
        monthMap[monthKey].totalSpend += txn.amount;
        monthMap[monthKey].transactions.push(txn);
      });
      return Object.keys(monthMap).sort().map(function(key) {
        var monthData = monthMap[key];
        return {
          month: monthData.month,
          totalSpend: monthData.totalSpend,
          categoryBreakdown: aggregateByCategory(monthData.transactions)
        };
      });
    }
    return {
      aggregateByCategory: aggregateByCategory,
      aggregateByMonth: aggregateByMonth
    };
  }]);
})();