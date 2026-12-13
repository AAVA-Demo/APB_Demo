(function() {
  'use strict';
  angular.module('transactions.module').service('SearchFilterService', [function() {
    var self = this;
    self.applyFilter = function(transactions, filterCriteria) {
      if (!transactions || !transactions.length) return [];
      var filtered = transactions;
      if (filterCriteria.searchTerm) {
        var term = filterCriteria.searchTerm.toLowerCase();
        filtered = filtered.filter(function(txn) {
          return (txn.merchantName && txn.merchantName.toLowerCase().indexOf(term) !== -1) ||
                 (txn.description && txn.description.toLowerCase().indexOf(term) !== -1);
        });
      }
      if (filterCriteria.cardId) {
        filtered = filtered.filter(function(txn) {
          return txn.cardId === filterCriteria.cardId;
        });
      }
      if (filterCriteria.transactionType) {
        filtered = filtered.filter(function(txn) {
          return txn.transactionType === filterCriteria.transactionType;
        });
      }
      if (filterCriteria.status) {
        filtered = filtered.filter(function(txn) {
          return txn.status === filterCriteria.status;
        });
      }
      return filtered;
    };
  }]);
})();