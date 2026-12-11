(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .controller('DashboardController', ['$scope', 'KPIAggregationService', 'DataRefreshService', function($scope, KPIAggregationService, DataRefreshService) {
      var vm = this;
      vm.kpi = null;
      vm.loading = true;
      vm.error = null;
      vm.loadKPIs = function() {
        vm.loading = true;
        KPIAggregationService.getKPIs().then(function(kpi) {
          vm.kpi = kpi;
          vm.loading = false;
          vm.error = null;
        }).catch(function(error) {
          vm.error = 'Failed to load dashboard data';
          vm.loading = false;
        });
      };
      vm.loadKPIs();
      DataRefreshService.startAutoRefresh(function(kpi) {
        vm.kpi = kpi;
        $scope.$apply();
      });
      $scope.$on('$destroy', function() {
        DataRefreshService.stopAutoRefresh();
      });
    }]);
})();