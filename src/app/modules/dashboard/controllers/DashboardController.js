(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .controller('DashboardController', ['$scope', '$interval', 'KpiAggregationService', function($scope, $interval, KpiAggregationService) {
      const vm = this;
      vm.kpis = {};
      vm.loading = true;
      vm.error = null;
      vm.lastUpdated = null;
      const loadKpis = function() {
        vm.loading = true;
        vm.error = null;
        KpiAggregationService.getKpis()
          .then(function(data) {
            vm.kpis = data;
            vm.lastUpdated = new Date();
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data. Please try again.';
            vm.loading = false;
            console.error('Dashboard load error:', error);
          });
      };
      loadKpis();
      const refreshInterval = $interval(loadKpis, 300000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
      vm.refresh = loadKpis;
    }]);
})();