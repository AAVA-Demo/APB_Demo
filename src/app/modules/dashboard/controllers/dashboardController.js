(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('dashboardController', ['$scope', '$interval', 'kpiAggregationService', function($scope, $interval, kpiAggregationService) {
      var vm = this;
      vm.kpis = {};
      vm.loading = true;
      vm.error = null;
      function loadKPIs() {
        vm.loading = true;
        kpiAggregationService.getKPIs()
          .then(function(kpis) {
            vm.kpis = kpis;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data';
            vm.loading = false;
          });
      }
      loadKPIs();
      var refreshInterval = $interval(loadKPIs, 60000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();