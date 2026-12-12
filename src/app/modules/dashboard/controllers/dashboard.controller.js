(function() {
  'use strict';
  angular.module('creditCardApp.dashboard').controller('DashboardController', ['$scope', '$interval', 'KpiCalculationService', function($scope, $interval, KpiCalculationService) {
    var vm = this;
    vm.kpis = [];
    vm.lastUpdated = null;
    vm.loading = true;
    vm.error = null;
    function loadKPIs() {
      KpiCalculationService.refreshKPIs().then(function(data) {
        vm.kpis = data.kpis;
        vm.lastUpdated = data.lastUpdated;
        vm.loading = false;
      }, function(error) {
        vm.error = 'Failed to load dashboard data';
        vm.loading = false;
      });
    }
    loadKPIs();
    var refreshInterval = $interval(function() {
      loadKPIs();
    }, 30000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
  }]);
})();