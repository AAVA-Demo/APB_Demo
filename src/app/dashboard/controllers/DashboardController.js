(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .controller('DashboardController', ['DataAggregationService', 'KpiCalculationService', '$scope', '$interval', DashboardController]);
  function DashboardController(DataAggregationService, KpiCalculationService, $scope, $interval) {
    var vm = this;
    vm.kpis = {};
    vm.loading = true;
    vm.error = null;
    function loadDashboard() {
      vm.loading = true;
      DataAggregationService.getAllCardsData().then(function(data) {
        vm.kpis = KpiCalculationService.calculateKPIs(data.cards, data.transactions);
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load dashboard data. Please try again.';
        vm.loading = false;
      });
    }
    loadDashboard();
    var refreshInterval = $interval(loadDashboard, 30000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
  }
})();