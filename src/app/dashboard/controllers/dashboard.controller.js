(function() {
  'use strict';
  angular.module('dashboardModule')
    .controller('DashboardController', DashboardController);
  DashboardController.$inject = ['$scope', 'KPIAggregationService', '$interval'];
  function DashboardController($scope, KPIAggregationService, $interval) {
    var vm = this;
    vm.dashboardData = {
      kpiSummary: null,
      creditCards: [],
      isLoading: true,
      error: null
    };
    function loadKPIData() {
      vm.dashboardData.isLoading = true;
      KPIAggregationService.getKPISummary().then(function(data) {
        vm.dashboardData.kpiSummary = data.kpiSummary;
        vm.dashboardData.creditCards = data.creditCards;
        vm.dashboardData.isLoading = false;
      }).catch(function(error) {
        vm.dashboardData.error = 'Failed to load dashboard data';
        vm.dashboardData.isLoading = false;
      });
    }
    loadKPIData();
    var refreshInterval = $interval(function() {
      loadKPIData();
    }, 30000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
  }
})();