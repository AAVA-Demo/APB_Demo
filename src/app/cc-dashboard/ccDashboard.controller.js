(function() {
  'use strict';
  angular.module('ccDashboard').controller('CCDashboardController', ['$scope', '$interval', 'KPIAggregationService', function($scope, $interval, KPIAggregationService) {
    const vm = this;
    vm.dashboardKPIs = {};
    vm.loading = true;
    const loadKPIs = function() {
      KPIAggregationService.getAggregatedKPIs().then(function(data) {
        vm.dashboardKPIs = data;
        vm.loading = false;
      });
    };
    loadKPIs();
    const refreshInterval = $interval(loadKPIs, 60000);
    $scope.$on('$destroy', function() {
      $interval.cancel(refreshInterval);
    });
  }]);
})();