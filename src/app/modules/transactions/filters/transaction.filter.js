(function() {
  'use strict';
  angular.module('transactionManagement')
    .filter('transactionFilter', function() {
      return function(transactions, filterParams) {
        if (!filterParams) return transactions;
        return transactions.filter(function(t) {
          if (filterParams.cardId && t.cardId !== filterParams.cardId) return false;
          if (filterParams.startDate && new Date(t.transactionDate) < new Date(filterParams.startDate)) return false;
          if (filterParams.endDate && new Date(t.transactionDate) > new Date(filterParams.endDate)) return false;
          if (filterParams.category && t.category !== filterParams.category) return false;
          if (filterParams.minAmount && t.amount < filterParams.minAmount) return false;
          if (filterParams.maxAmount && t.amount > filterParams.maxAmount) return false;
          return true;
        });
      };
    });
})();