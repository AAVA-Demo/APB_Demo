(function() {
  'use strict';
  angular.module('app.dashboard').controller('KpiDashboardController', ['$scope', '$interval', 'KpiAggregationService', 'AuthService', function($scope, $interval, KpiAggregationService, AuthService) {
    var vm = this;
    vm.loading = true;
    vm.kpis = null;
    vm.error = null;
    vm.refreshing = false;
    function loadKpis() {
      vm.loading = true;
      AuthService.validateSession().then(function() {
        return KpiAggregationService.getKpis();
      }).then(function(data) {
        vm.kpis = data;
        vm.loading = false;
        vm.refreshing = false;
        $scope.$apply();
      }).catch(function(err) {
        vm.error = 'Failed to load KPI data';
        vm.loading = false;
        $scope.$apply();
      });
    }
    loadKpis();
    var refreshInterval = $interval(function() {
      vm.refreshing = true;
      KpiAggregationService.getKpis().then(function(data) {
        vm.kpis = data;
        vm.refreshing = false;
      });
    }, 30000);
    $scope.$on('$destroy', function() {
      $interval.cancel(refreshInterval);
    });
  }]);
})();