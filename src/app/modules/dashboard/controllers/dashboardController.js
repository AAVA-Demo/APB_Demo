(function() {
  'use strict';
  angular.module('dashboard.module')
    .controller('dashboardController', ['$scope', 'kpiAggregationService', 'dataRefreshService', function($scope, kpiAggregationService, dataRefreshService) {
      const vm = this;
      vm.kpis = {};
      vm.cardSummaries = [];
      vm.loading = true;
      function loadKPIs() {
        kpiAggregationService.getKPIs().then(function(data) {
          vm.kpis = data.kpis;
          vm.cardSummaries = data.cardSummaries;
          $scope.kpis = vm.kpis;
          $scope.cardSummaries = vm.cardSummaries;
          vm.loading = false;
        }).catch(function(error) {
          console.error('Error loading KPIs:', error);
          vm.loading = false;
        });
      }
      loadKPIs();
      dataRefreshService.startAutoRefresh(function(data) {
        vm.kpis = data.kpis;
        vm.cardSummaries = data.cardSummaries;
        $scope.kpis = vm.kpis;
        $scope.cardSummaries = vm.cardSummaries;
      }, 60000);
      $scope.$on('$destroy', function() {
        dataRefreshService.stopAutoRefresh();
      });
    }]);
})();