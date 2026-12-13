(function() {
  'use strict';
  angular.module('dashboardKpiModule')
    .controller('DashboardKpiController', ['$scope', '$interval', 'DashboardService', 'KpiCalculatorFactory', function($scope, $interval, DashboardService, KpiCalculatorFactory) {
      var vm = this;
      vm.kpiData = {};
      vm.loading = true;
      vm.error = null;
      var refreshInterval;
      function loadKpiData() {
        vm.loading = true;
        vm.error = null;
        DashboardService.getKpiData()
          .then(function(data) {
            vm.kpiData = data;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data. Please try again.';
            vm.loading = false;
          });
      }
      function init() {
        loadKpiData();
        refreshInterval = $interval(loadKpiData, 30000);
      }
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
      init();
    }]);
})();