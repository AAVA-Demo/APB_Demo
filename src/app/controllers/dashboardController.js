(function() {
  'use strict';
  angular.module('creditCardApp').controller('dashboardController', ['$scope', 'creditCardService', 'transactionService', 'kpiAggregatorFactory', 'dataRefreshService', function($scope, creditCardService, transactionService, kpiAggregatorFactory, dataRefreshService) {
    var vm = this;
    vm.kpis = {
      monthlySpend: 0,
      totalCreditLimit: 0,
      availableCredit: 0,
      outstandingAmount: 0
    };
    vm.loading = true;
    vm.error = null;
    function loadDashboardData() {
      vm.loading = true;
      vm.error = null;
      Promise.all([
        creditCardService.fetchCardData(),
        transactionService.fetchTransactionData()
      ]).then(function(results) {
        var cardData = results[0];
        var transactionData = results[1];
        vm.kpis = kpiAggregatorFactory.aggregateKPIs(cardData, transactionData);
        vm.loading = false;
        $scope.$apply();
      }).catch(function(error) {
        vm.error = 'Failed to load dashboard data. Please try again.';
        vm.loading = false;
        $scope.$apply();
      });
    }
    loadDashboardData();
    dataRefreshService.startPolling(function() {
      loadDashboardData();
    });
    $scope.$on('$destroy', function() {
      dataRefreshService.stopPolling();
    });
  }]);
})();