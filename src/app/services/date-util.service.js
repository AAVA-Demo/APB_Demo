(function() {
  'use strict';
  angular.module('creditCardApp').service('DateUtilService', DateUtilService);
  DateUtilService.$inject = [];
  function DateUtilService() {
    var vm = this;
    vm.calculateMonthlyTrend = function(transactions) {
      var monthMap = {};
      transactions.forEach(function(t) {
        var date = new Date(t.transactionDate);
        var monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
        if (!monthMap[monthKey]) {
          monthMap[monthKey] = 0;
        }
        monthMap[monthKey] += t.amount || 0;
      });
      return Object.keys(monthMap).sort().map(function(month) {
        return {month: month, spend: monthMap[month]};
      });
    };
    vm.formatDate = function(dateStr) {
      var date = new Date(dateStr);
      return date.toLocaleDateString();
    };
  }
})();