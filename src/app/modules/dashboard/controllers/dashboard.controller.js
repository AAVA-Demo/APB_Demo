(function() {
  'use strict';
  angular.module('dashboard.module')
    .controller('DashboardController', ['$scope', '$interval', 'KpiAggregationService', function($scope, $interval, KpiAggregationService) {
      const vm = this;
      vm.kpis = {};
      vm.cards = [];
      vm.isLoading = true;
      vm.lastRefreshed = null;
      vm.loadKpis = function() {
        vm.isLoading = true;
        KpiAggregationService.getKpis().then(function(kpis) {
          vm.kpis = kpis;
          vm.lastRefreshed = new Date();
          vm.isLoading = false;
        }, function(error) {
          console.error('Error loading KPIs:', error);
          vm.isLoading = false;
        });
      };
      vm.loadKpis();
      const refreshInterval = $interval(function() {
        vm.loadKpis();
      }, 60000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();