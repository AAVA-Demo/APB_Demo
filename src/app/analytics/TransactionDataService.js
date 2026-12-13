(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionDataService', ['TransactionRepository', '$q', function(TransactionRepository, $q) {
      const self = this;
      
      self.getTransactions = function(dateRange) {
        return TransactionRepository.getTransactions(null, null).then(function(transactions) {
          if (!dateRange) return transactions;
          return transactions.filter(function(txn) {
            const txnDate = new Date(txn.date);
            if (dateRange.startDate && txnDate < new Date(dateRange.startDate)) return false;
            if (dateRange.endDate && txnDate > new Date(dateRange.endDate)) return false;
            return true;
          });
        });
      };
      
      self.getAllTransactions = function() {
        return TransactionRepository.getTransactions(null, null);
      };
    }]);
})();