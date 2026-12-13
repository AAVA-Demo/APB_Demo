(function() {
  'use strict';
  angular.module('app.dashboard')
    .controller('DashboardController', ['KPIAggregationService', '$scope', '$interval', function(KPIAggregationService, $scope, $interval) {
      var vm = this;
      vm.kpiData = null;
      vm.loading = true;
      vm.error = null;
      vm.loadData = function() {
        vm.loading = true;
        KPIAggregationService.loadDashboardData()
          .then(function(data) {
            vm.kpiData = data;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data';
            vm.loading = false;
          });
      };
      vm.loadData();
      var refreshInterval = $interval(vm.loadData, 300000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();