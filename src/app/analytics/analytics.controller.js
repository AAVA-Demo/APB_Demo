(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .controller('AnalyticsController', AnalyticsController);
  AnalyticsController.$inject = ['TransactionDataService', '$filter', '$scope'];
  function AnalyticsController(TransactionDataService, $filter, $scope) {
    var vm = this;
    vm.dateRange = {from: null, to: null};
    vm.applyFilter = function() {
      TransactionDataService.getTransactionHistory(vm.dateRange).then(function(transactions) {
        vm.transactions = transactions;
      });
    };
  }
})();