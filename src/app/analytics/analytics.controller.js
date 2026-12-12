(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .controller('AnalyticsController', AnalyticsController);
  AnalyticsController.$inject = ['TransactionDataFactory', 'SpendingAggregationService', '$scope'];
  function AnalyticsController(TransactionDataFactory, SpendingAggregationService, $scope) {
    const vm = this;
    vm.analyticsData = {};
    vm.errorMessage = '';
    vm.loading = true;
    activate();
    function activate() {
      TransactionDataFactory.getTransactions(12).then(function(transactions) {
        vm.analyticsData = SpendingAggregationService.aggregate(transactions);
        vm.loading = false;
      }).catch(function(error) {
        vm.errorMessage = error;
        vm.loading = false;
      });
    }
  }
})();