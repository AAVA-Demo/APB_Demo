(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .controller('DashboardController', ['$scope', '$interval', 'KPIAggregationService', function($scope, $interval, KPIAggregationService) {
      const vm = this;
      vm.kpis = null;
      vm.loading = true;
      vm.error = null;
      function loadKPIs() {
        KPIAggregationService.getKPIs().then(data => {
          vm.kpis = data;
          vm.loading = false;
        }).catch(err => {
          vm.error = 'Failed to load KPIs';
          vm.loading = false;
        });
      }
      loadKPIs();
      const refreshInterval = $interval(loadKPIs, 30000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();