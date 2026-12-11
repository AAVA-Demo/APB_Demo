(function() {
  'use strict';
  angular.module('creditCardApp').controller('dashboardController', ['$scope', 'creditCardService', 'transactionService', 'kpiAggregationFactory', function($scope, creditCardService, transactionService, kpiAggregationFactory) {
    const vm = this;
    vm.kpis = {};
    vm.loading = true;
    vm.error = null;
    vm.init = function() {
      Promise.all([
        creditCardService.getAllCards(),
        transactionService.getMonthlyTransactions()
      ]).then(([cards, transactions]) => {
        vm.kpis = kpiAggregationFactory.calculateKPIs(cards, transactions);
        vm.loading = false;
        $scope.$apply();
      }).catch(err => {
        vm.error = 'Failed to load dashboard data. Please try again.';
        vm.loading = false;
        $scope.$apply();
      });
    };
    vm.init();
  }]);
})();