(function() {
  'use strict';
  angular.module('transactionManagement.module').service('TransactionManagementService', ['TransactionDataFactory', 'CreditCardFactory', '$q', function(TransactionDataFactory, CreditCardFactory, $q) {
    var self = this;
    self.getTransactions = function(userId, pageNumber, pageSize, filters) {
      return CreditCardFactory.getUserCards(userId).then(function(cardIds) {
        return TransactionDataFactory.getTransactions(cardIds, pageNumber, pageSize, filters);
      });
    };
  }]);
})();