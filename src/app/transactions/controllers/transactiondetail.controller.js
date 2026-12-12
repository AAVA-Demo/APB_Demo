(function() {
  'use strict';
  angular.module('creditCardApp.transactions')
    .controller('TransactionDetailController', ['$scope', 'TransactionService', function($scope, TransactionService) {
      const vm = this;
      vm.transaction = null;
      vm.init = function(transactionId) {
        if (transactionId) {
          vm.loadTransaction(transactionId);
        }
      };
      vm.loadTransaction = function(transactionId) {
        TransactionService.getTransactionById(transactionId)
          .then(function(transaction) {
            vm.transaction = transaction;
            $scope.$apply();
          })
          .catch(function(error) {
            console.error('Error loading transaction details:', error);
          });
      };
    }]);
})();