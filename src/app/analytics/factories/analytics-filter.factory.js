(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .factory('AnalyticsFilterFactory', [function() {
      return {
        filterByCategory: function(transactions, category) {
          if (!category || category === 'All') return transactions;
          return transactions.filter(function(txn) { return txn.category === category; });
        },
        filterByDateRange: function(transactions, startDate, endDate) {
          return transactions.filter(function(txn) {
            var txnDate = new Date(txn.transactionDate);
            return txnDate >= startDate && txnDate <= endDate;
          });
        }
      };
    }]);
})();