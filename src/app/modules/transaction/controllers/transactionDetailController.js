(function() {
  'use strict';
  angular.module('transactionModule').controller('TransactionDetailController', ['$scope', '$routeParams', '$location', 'TransactionManagementService', function($scope, $routeParams, $location, TransactionManagementService) {
    var vm = this;
    vm.transaction = null;
    vm.loading = true;
    vm.error = null;
    function loadTransaction() {
      var transactionId = $routeParams.transactionId;
      TransactionManagementService.getTransactionById(transactionId).then(function(transaction) {
        vm.transaction = transaction;
        vm.loading = false;
        vm.error = null;
      }).catch(function(error) {
        vm.error = 'Failed to load transaction details';
        vm.loading = false;
        console.error('Transaction detail error:', error);
      });
    }
    vm.goBack = function() {
      $location.path('/transactions');
    };
    loadTransaction();
  }]);
})();