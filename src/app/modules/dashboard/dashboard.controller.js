(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .controller('DashboardController', ['$scope', '$interval', 'KpiAggregationService', DashboardController]);
  function DashboardController($scope, $interval, KpiAggregationService) {
    var vm = this;
    vm.kpis = {};
    vm.loading = false;
    vm.error = null;
    vm.refreshKPIs = refreshKPIs;
    activate();
    function activate() {
      loadKPIs();
      $interval(loadKPIs, 300000);
    }
    function loadKPIs() {
      vm.loading = true;
      vm.error = null;
      KpiAggregationService.getKPIs()
        .then(function(data) {
          vm.kpis = data;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load dashboard data. Please try again.';
          vm.loading = false;
          console.error('KPI load error:', error);
        });
    }
    function refreshKPIs() {
      loadKPIs();
    }
  }
})();