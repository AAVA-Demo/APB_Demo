(function() {
  'use strict';
  angular.module('transactionManagement')
    .filter('dateRangeFilter', [function() {
      return function(transactions, dateFrom, dateTo) {
        if (!dateFrom && !dateTo) {
          return transactions;
        }
        return transactions.filter(function(t) {
          var tDate = new Date(t.transactionDate);
          if (dateFrom && dateTo) {
            return tDate >= dateFrom && tDate <= dateTo;
          } else if (dateFrom) {
            return tDate >= dateFrom;
          } else if (dateTo) {
            return tDate <= dateTo;
          }
          return true;
        });
      };
    }]);
})();