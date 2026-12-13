(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .controller('DashboardController', ['$scope', '$interval', 'KPIAggregationService', function($scope, $interval, KPIAggregationService) {
      var vm = this;
      vm.kpis = {};
      vm.loading = true;
      vm.error = null;
      function loadKPIs() {
        vm.loading = true;
        KPIAggregationService.getKPIs().then(function(kpis) {
          vm.kpis = kpis;
          vm.loading = false;
        }, function(error) {
          vm.error = 'Failed to load KPIs';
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