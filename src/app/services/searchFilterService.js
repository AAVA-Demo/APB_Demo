(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('SearchFilterService', [function() {
      this.applyFilter = function(transactions, filter) {
        return transactions.filter(function(txn) {
          if (filter.cardId && txn.cardId !== filter.cardId) return false;
          if (filter.startDate && txn.date < filter.startDate) return false;
          if (filter.endDate && txn.date > filter.endDate) return false;
          if (filter.minAmount && txn.amount < filter.minAmount) return false;
          if (filter.maxAmount && txn.amount > filter.maxAmount) return false;
          if (filter.category && txn.category !== filter.category) return false;
          if (filter.searchTerm) {
            const term = filter.searchTerm.toLowerCase();
            const searchable = (txn.merchant + ' ' + txn.description + ' ' + txn.category).toLowerCase();
            if (!searchable.includes(term)) return false;
          }
          return true;
        });
      };
    }]);
})();