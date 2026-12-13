(function() {
  'use strict';
  angular.module('dashboard.module')
    .controller('DashboardController', DashboardController);
  DashboardController.$inject = ['KPIAggregationService', '$scope', '$interval'];
  function DashboardController(KPIAggregationService, $scope, $interval) {
    var vm = this;
    vm.dashboardViewModel = {
      kpis: {},
      cards: [],
      lastUpdated: null,
      isLoading: false
    };
    vm.loadKPIs = loadKPIs;
    activate();
    function activate() {
      loadKPIs();
      var refreshInterval = $interval(loadKPIs, 60000);
      $scope.$on('$destroy', function() {
        $interval.cancel(refreshInterval);
      });
    }
    function loadKPIs() {
      vm.dashboardViewModel.isLoading = true;
      KPIAggregationService.getKPIs('user123').then(function(kpis) {
        vm.dashboardViewModel.kpis = kpis;
        vm.dashboardViewModel.lastUpdated = new Date();
        vm.dashboardViewModel.isLoading = false;
      }).catch(function(error) {
        vm.dashboardViewModel.isLoading = false;
        console.error('Error loading KPIs:', error);
      });
    }
  }
})();