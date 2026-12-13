(function() {
  'use strict';
  angular.module('app.dashboard').controller('DashboardController', ['$scope', '$interval', 'KPIAggregationService', function($scope, $interval, KPIAggregationService) {
    var vm = this;
    vm.kpis = {};
    vm.loading = true;
    vm.error = null;
    vm.loadKPIs = function() {
      vm.loading = true;
      KPIAggregationService.loadKPIs().then(function(kpis) {
        vm.kpis = kpis;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load KPIs. Please try again.';
        vm.loading = false;
      });
    };
    vm.loadKPIs();
    var refreshInterval = $interval(function() {
      vm.loadKPIs();
    }, 30000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
  }]);
})();