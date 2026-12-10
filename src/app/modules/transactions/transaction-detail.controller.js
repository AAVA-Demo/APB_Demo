(function() {
  'use strict';
  angular.module('app.transactions')
    .controller('TransactionDetailController', ['$routeParams', 'TransactionService', function($routeParams, TransactionService) {
      var vm = this;
      vm.transaction = null;
      vm.isLoading = true;
      TransactionService.getTransactionById($routeParams.id)
        .then(function(data) {
          vm.transaction = data;
          vm.isLoading = false;
        })
        .catch(function(error) {
          console.error('Failed to load transaction details:', error);
          vm.isLoading = false;
        });
    }]);
})();