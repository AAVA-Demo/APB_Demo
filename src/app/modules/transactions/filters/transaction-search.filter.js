(function() {
  'use strict';
  angular.module('app.transactions')
    .filter('transactionSearch', [function() {
      return function(transactions, searchText) {
        if (!searchText) return transactions;
        return _.filter(transactions, function(txn) {
          return txn.merchantName.toLowerCase().indexOf(searchText.toLowerCase()) !== -1 ||
                 txn.description.toLowerCase().indexOf(searchText.toLowerCase()) !== -1;
        });
      };
    }]);
})();