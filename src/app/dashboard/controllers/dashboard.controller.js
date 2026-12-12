(function() {
  'use strict';
  angular.module('creditCardApp.dashboard').controller('DashboardController', ['$scope', '$interval', 'AuthService', 'KpiAggregationService', 'API_CONFIG', function($scope, $interval, AuthService, KpiAggregationService, API_CONFIG) {
    const vm = this;
    vm.kpiData = null;
    vm.loading = true;
    vm.error = null;
    let refreshInterval;
    const init = () => {
      AuthService.validateSession().then(() => {
        loadKpis();
        refreshInterval = $interval(loadKpis, API_CONFIG.refreshInterval);
      }, error => {
        vm.error = 'Authentication failed';
        vm.loading = false;
      });
    };
    const loadKpis = () => {
      vm.loading = true;
      KpiAggregationService.getConsolidatedKpis().then(kpis => {
        vm.kpiData = kpis;
        vm.loading = false;
        $scope.$apply();
      }, error => {
        vm.error = 'Failed to load dashboard data';
        vm.loading = false;
      });
    };
    $scope.$on('$destroy', () => {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
    init();
  }]);
})();