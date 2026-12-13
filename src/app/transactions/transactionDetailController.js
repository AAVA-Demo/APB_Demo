(function() {
  'use strict';
  angular.module('transactionModule')
    .controller('TransactionDetailController', ['transactionService', '$routeParams', function(transactionService, $routeParams) {
      var vm = this;
      vm.transaction = null;
      vm.loading = true;

      function init() {
        var transactionId = $routeParams.id;
        transactionService.getTransactionById(transactionId)
          .then(function(transaction) {
            vm.transaction = transaction;
            vm.loading = false;
          })
          .catch(function(error) {
            console.error('Failed to load transaction details', error);
            vm.loading = false;
          });
      }

      init();
    }]);
})();