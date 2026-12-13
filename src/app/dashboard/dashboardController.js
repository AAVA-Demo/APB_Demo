(function() {
  'use strict';
  angular.module('dashboardModule').controller('DashboardController', ['$scope', '$interval', 'kpiAggregationService', 'authService', function($scope, $interval, kpiAggregationService, authService) {
    const vm = this;
    vm.kpis = {};
    vm.loading = true;
    vm.error = null;
    function loadKPIs() {
      authService.validateSession().then(function(session) {
        const userId = authService.getUserId();
        return kpiAggregationService.getKPIs(userId);
      }).then(function(kpis) {
        vm.kpis = kpis;
        vm.loading = false;
        $scope.$apply();
      }).catch(function(error) {
        vm.error = 'Failed to load dashboard data';
        vm.loading = false;
        $scope.$apply();
      });
    }
    loadKPIs();
    const refreshInterval = $interval(function() {
      const userId = authService.getUserId();
      kpiAggregationService.getKPIs(userId).then(function(kpis) {
        vm.kpis = kpis;
      }).catch(function(error) {
        console.error('Auto-refresh failed:', error);
      });
    }, 10000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
  }]);
})();