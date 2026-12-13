(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .controller('DashboardController', ['KpiAggregationService', '$scope', DashboardController]);
  function DashboardController(KpiAggregationService, $scope) {
    var vm = this;
    vm.kpis = {};
    vm.loading = true;
    vm.error = null;
    vm.refreshData = refreshData;
    init();
    function init() {
      loadKPIs();
    }
    function loadKPIs() {
      vm.loading = true;
      vm.error = null;
      KpiAggregationService.getKPIs()
        .then(function(kpiData) {
          vm.kpis = kpiData;
          $scope.kpis = kpiData;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load dashboard data. Please try again.';
          vm.loading = false;
        });
    }
    function refreshData() {
      loadKPIs();
    }
  }
})();