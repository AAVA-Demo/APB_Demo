(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .controller('TransactionListController', ['AnalyticsService', '$scope', function(AnalyticsService, $scope) {
      const vm = this;
      vm.transactions = [];
      vm.selectedCategory = null;
      vm.loading = true;
      init();
      function init() {
        loadTransactions();
      }
      function loadTransactions() {
        vm.loading = true;
        AnalyticsService.getTransactions()
          .then(function(transactions) {
            vm.transactions = transactions;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.loading = false;
          });
      }
    }]);
})();