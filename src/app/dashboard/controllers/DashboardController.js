(function() {
  'use strict';
  angular.module('creditCardDashboard').controller('DashboardController', ['KpiAggregationService', '$scope', '$interval', function(KpiAggregationService, $scope, $interval) {
    var vm = this;
    vm.kpis = {};
    vm.loading = true;
    function loadKpis() {
      KpiAggregationService.getAggregatedKpis().then(function(data) {
        vm.kpis = data;
        vm.loading = false;
      }).catch(function(err) {
        vm.loading = false;
        console.error('Error loading KPIs:', err);
      });
    }
    loadKpis();
    var refreshInterval = $interval(loadKpis, 10000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
  }]);
})();