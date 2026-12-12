(function() {
  'use strict';
  angular.module('creditCard.dashboard').controller('DashboardController', ['$scope', 'KPIAggregationService', 'RefreshService', function($scope, KPIAggregationService, RefreshService) {
    const vm = this;
    vm.kpis = {};
    vm.loading = true;
    vm.error = null;
    function loadKPIs() {
      KPIAggregationService.getKPIs().then(function(data) {
        vm.kpis = data;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load KPIs';
        vm.loading = false;
      });
    }
    loadKPIs();
    RefreshService.startRefresh(function(data) {
      vm.kpis = data;
    });
    $scope.$on('$destroy', function() {
      RefreshService.stopRefresh();
    });
  }]);
})();