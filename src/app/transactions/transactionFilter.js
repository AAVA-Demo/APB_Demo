(function() {
  'use strict';
  angular.module('transactionsModule')
    .filter('transactionFilter', [function() {
      return function(transactions, searchText) {
        if (!searchText) return transactions;
        const lowerSearch = searchText.toLowerCase();
        return transactions.filter(function(tx) {
          return (tx.merchant && tx.merchant.toLowerCase().indexOf(lowerSearch) !== -1) ||
                 (tx.description && tx.description.toLowerCase().indexOf(lowerSearch) !== -1) ||
                 (tx.category && tx.category.toLowerCase().indexOf(lowerSearch) !== -1) ||
                 (tx.cardNumber && tx.cardNumber.indexOf(lowerSearch) !== -1);
        });
      };
    }]);
})();