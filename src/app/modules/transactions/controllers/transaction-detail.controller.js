(function() {
  'use strict';
  angular.module('transactionModule')
    .controller('TransactionDetailController', ['$scope', '$routeParams', '$location', 'TransactionService', function($scope, $routeParams, $location, TransactionService) {
      var vm = this;
      vm.transaction = null;
      vm.loading = true;
      vm.error = null;
      function loadTransactionDetail() {
        vm.loading = true;
        vm.error = null;
        TransactionService.getTransactionById($routeParams.id)
          .then(function(data) {
            vm.transaction = data;
            vm.loading = false;
          }, function(error) {
            vm.error = 'Failed to load transaction details. Please try again.';
            vm.loading = false;
          });
      }
      vm.goBack = function() {
        $location.path('/transactions');
      };
      loadTransactionDetail();
    }]);
})();