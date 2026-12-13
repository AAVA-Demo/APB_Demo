(function() {
  'use strict';
  angular.module('app.dashboard').controller('DashboardOverviewController', ['$scope', 'KpiAggregationService', 'RealtimeDataService', function($scope, KpiAggregationService, RealtimeDataService) {
    var vm = this;
    vm.loading = true;
    vm.kpis = null;
    vm.error = null;
    function loadKpis() {
      vm.loading = true;
      KpiAggregationService.calculateKpis().then(function(data) {
        vm.kpis = data;
        vm.loading = false;
        $scope.$apply();
      }).catch(function(err) {
        vm.error = 'Failed to load dashboard data';
        vm.loading = false;
        $scope.$apply();
      });
    }
    loadKpis();
    RealtimeDataService.startPolling(function(kpis) {
      vm.kpis = kpis;
      $scope.$apply();
    }, 60000);
    $scope.$on('$destroy', function() {
      RealtimeDataService.stopPolling();
    });
  }]);
})();