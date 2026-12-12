(function() {
  'use strict';
  angular.module('analyticsModule').service('AnalyticsProcessingService', [function() {
    var self = this;
    self.aggregateByCategory = function(transactions) {
      if (!transactions || transactions.length === 0) return {};
      return transactions.reduce(function(acc, txn) {
        var cat = txn.category || 'Miscellaneous';
        acc[cat] = (acc[cat] || 0) + txn.amount;
        return acc;
      }, {});
    };
    self.calculateMonthlyTrends = function(transactions) {
      if (!transactions || transactions.length === 0) return [];
      var monthMap = {};
      transactions.forEach(function(txn) {
        var d = new Date(txn.date);
        var key = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
        monthMap[key] = (monthMap[key] || 0) + txn.amount;
      });
      var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      var result = [];
      Object.keys(monthMap).sort().forEach(function(key) {
        var parts = key.split('-');
        var monthIndex = parseInt(parts[1]) - 1;
        result.push({ month: months[monthIndex] + ' ' + parts[0], spend: monthMap[key] });
      });
      return result;
    };
  }]);
})();