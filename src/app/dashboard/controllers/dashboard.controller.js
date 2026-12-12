(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .controller('DashboardController', ['$scope', '$interval', 'KpiCalculationService', 'AuthService', function($scope, $interval, KpiCalculationService, AuthService) {
      var vm = this;
      vm.kpiData = {};
      vm.loading = true;
      vm.error = null;
      function loadKpis() {
        AuthService.validateSession()
          .then(function() {
            return KpiCalculationService.calculateKpis();
          })
          .then(function(kpiData) {
            vm.kpiData = kpiData;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data';
            vm.loading = false;
          });
      }
      loadKpis();
      var refreshInterval = $interval(loadKpis, 300000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();