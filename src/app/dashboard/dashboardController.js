(function() {
  'use strict';
  angular.module('dashboardModule')
    .controller('dashboardController', ['$scope', '$interval', 'creditCardService', 'kpiCalculatorFactory', function($scope, $interval, creditCardService, kpiCalculatorFactory) {
      const vm = this;
      vm.cards = [];
      vm.kpis = {
        totalMonthlySpend: 0,
        totalCreditLimit: 0,
        totalAvailableCredit: 0,
        totalOutstanding: 0
      };
      vm.loading = true;
      vm.error = null;
      function loadDashboard() {
        vm.loading = true;
        vm.error = null;
        creditCardService.getAllCards().then(function(cards) {
          vm.cards = cards;
          vm.kpis = kpiCalculatorFactory.calculateKPIs(cards);
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load dashboard data. Please try again.';
          vm.loading = false;
        });
      }
      loadDashboard();
      const refreshInterval = $interval(loadDashboard, 300000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();