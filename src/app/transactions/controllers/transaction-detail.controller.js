(function() {
  'use strict';
  angular.module('transactionModule')
    .controller('TransactionDetailController', ['TransactionService', '$routeParams', '$scope', '$location', TransactionDetailController]);
  function TransactionDetailController(TransactionService, $routeParams, $scope, $location) {
    var vm = this;
    vm.transaction = null;
    vm.loading = true;
    vm.error = null;
    vm.goBack = goBack;
    activate();
    function activate() {
      var transactionId = $routeParams.id;
      TransactionService.getTransactionById(transactionId).then(function(data) {
        vm.transaction = data;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Unable to load transaction details';
        vm.loading = false;
      });
    }
    function goBack() {
      $location.path('/transactions');
    }
  }
  TransactionDetailController.$inject = ['TransactionService', '$routeParams', '$scope', '$location'];
})();