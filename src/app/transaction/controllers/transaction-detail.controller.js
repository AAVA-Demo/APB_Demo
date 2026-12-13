(function() {
  'use strict';
  angular.module('transactionModule').controller('TransactionDetailController', ['$scope', '$routeParams', '$location', 'TransactionService', function($scope, $routeParams, $location, TransactionService) {
    const vm = this;
    vm.loading = true;
    vm.error = null;
    vm.transaction = null;
    vm.init = function() {
      const txnId = $routeParams.id;
      TransactionService.getTransactionById(txnId).then(function(data) {
        vm.transaction = data;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load transaction details. Please try again later.';
        vm.loading = false;
      });
    };
    vm.goBack = function() {
      $location.path('/transactions');
    };
    vm.init();
  }]);
})();