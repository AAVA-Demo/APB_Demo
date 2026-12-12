(function() {
  'use strict';
  angular.module('creditCardApp.spendingAnalytics')
    .filter('dateRange', [function() {
      return function(transactions, startDate, endDate) {
        if (!transactions || !startDate || !endDate) {
          return transactions;
        }
        const start = new Date(startDate);
        const end = new Date(endDate);
        return transactions.filter(function(t) {
          const tDate = new Date(t.date);
          return tDate >= start && tDate <= end;
        });
      };
    }]);
})();