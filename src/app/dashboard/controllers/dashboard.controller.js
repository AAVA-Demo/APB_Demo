(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .controller('DashboardController', ['$scope', '$interval', 'KpiCalculationService', function($scope, $interval, KpiCalculationService) {
      var vm = this;
      vm.kpis = {
        monthlySpend: 0,
        totalCreditLimit: 0,
        availableCredit: 0,
        outstandingAmount: 0
      };
      vm.loading = true;
      vm.error = null;
      function loadKpis() {
        vm.loading = true;
        vm.error = null;
        KpiCalculationService.calculateKpis()
          .then(function(kpis) {
            vm.kpis = kpis;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load KPI data. Please try again.';
            vm.loading = false;
          });
      }
      loadKpis();
      var refreshInterval = $interval(function() {
        loadKpis();
      }, 10000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
      vm.refresh = function() {
        loadKpis();
      };
    }]);
})();