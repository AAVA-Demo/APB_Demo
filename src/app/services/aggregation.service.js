(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AggregationService', AggregationService);
  AggregationService.$inject = [];
  function AggregationService() {
    var vm = this;
    vm.aggregateByCategory = aggregateByCategory;
    vm.aggregateByMonth = aggregateByMonth;
    var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    function aggregateByCategory(transactions) {
      if (!transactions || !Array.isArray(transactions) || transactions.length === 0) {
        return [];
      }
      var totalAmount = transactions.reduce(function(sum, t) { return sum + (t.amount || 0); }, 0);
      var categoryMap = transactions.reduce(function(map, t) {
        var cat = t.category || 'Miscellaneous';
        if (!map[cat]) {
          map[cat] = { category: cat, totalAmount: 0, transactionCount: 0 };
        }
        map[cat].totalAmount += t.amount || 0;
        map[cat].transactionCount += 1;
        return map;
      }, {});
      var result = Object.keys(categoryMap).map(function(key) {
        var item = categoryMap[key];
        item.percentage = totalAmount > 0 ? (item.totalAmount / totalAmount * 100).toFixed(2) : 0;
        return item;
      });
      return result;
    }
    function aggregateByMonth(transactions) {
      if (!transactions || !Array.isArray(transactions) || transactions.length === 0) {
        return [];
      }
      var monthMap = transactions.reduce(function(map, t) {
        var date = new Date(t.transactionDate);
        var monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
        if (!map[monthKey]) {
          map[monthKey] = { month: monthKey, totalSpend: 0, transactions: [] };
        }
        map[monthKey].totalSpend += t.amount || 0;
        map[monthKey].transactions.push(t);
        return map;
      }, {});
      var result = Object.keys(monthMap).sort().map(function(key) {
        var monthData = monthMap[key];
        return {
          month: monthData.month,
          totalSpend: monthData.totalSpend,
          categoryBreakdown: aggregateByCategory(monthData.transactions)
        };
      });
      return result;
    }
  }
})();