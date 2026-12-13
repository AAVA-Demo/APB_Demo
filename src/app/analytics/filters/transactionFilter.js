(function() {
  'use strict';
  angular.module('transactionAnalytics')
    .filter('transactionFilter', [function() {
      return function(transactions, searchText) {
        if (!searchText) return transactions;
        return transactions.filter(function(txn) {
          return txn.merchant.toLowerCase().indexOf(searchText.toLowerCase()) !== -1 ||
                 txn.category.toLowerCase().indexOf(searchText.toLowerCase()) !== -1 ||
                 txn.description.toLowerCase().indexOf(searchText.toLowerCase()) !== -1;
        });
      };
    }]);
})();