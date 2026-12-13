(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionFilterService', ['TransactionRepository', '$q', function(TransactionRepository, $q) {
      const self = this;
      
      self.applyFilter = function(filterCriteria) {
        const pagination = {
          pageNumber: filterCriteria.pageNumber || 1,
          pageSize: filterCriteria.pageSize || 10
        };
        return TransactionRepository.getTransactions(filterCriteria.selectedCardId, pagination);
      };
      
      self.filterByDateRange = function(transactions, startDate, endDate) {
        if (!startDate && !endDate) return transactions;
        return transactions.filter(function(txn) {
          const txnDate = new Date(txn.date);
          if (startDate && txnDate < new Date(startDate)) return false;
          if (endDate && txnDate > new Date(endDate)) return false;
          return true;
        });
      };
    }]);
})();