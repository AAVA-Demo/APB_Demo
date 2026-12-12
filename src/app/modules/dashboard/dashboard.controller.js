(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .controller('DashboardController', DashboardController);
  DashboardController.$inject = ['KPIAggregationService', '$scope', '$interval'];
  function DashboardController(KPIAggregationService, $scope, $interval) {
    var vm = this;
    vm.kpis = {};
    vm.loading = true;
    vm.error = null;
    function loadKPIs() {
      vm.loading = true;
      KPIAggregationService.getKPIs()
        .then(function(data) {
          vm.kpis = data;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load dashboard KPIs';
          vm.loading = false;
        });
    }
    loadKPIs();
    var refreshInterval = $interval(function() {
      loadKPIs();
    }, 30000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
  }
})();