(function() {
  'use strict';
  angular.module('transactionManagement').filter('transactionFilter', transactionFilter);
  function transactionFilter() {
    return function(transactions, searchText) {
      if (!searchText) return transactions;
      var lowerSearch = searchText.toLowerCase();
      return transactions.filter(function(t) {
        return (t.description && t.description.toLowerCase().indexOf(lowerSearch) > -1) ||
               (t.merchantName && t.merchantName.toLowerCase().indexOf(lowerSearch) > -1) ||
               (t.amount && t.amount.toString().indexOf(lowerSearch) > -1);
      });
    };
  }
})();