(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .controller('DashboardController', DashboardController);
  DashboardController.$inject = ['CreditCardAggregationService', '$scope', '$timeout'];
  function DashboardController(CreditCardAggregationService, $scope, $timeout) {
    var vm = this;
    vm.kpis = null;
    vm.loading = true;
    vm.error = null;
    vm.loadKPIs = function() {
      vm.loading = true;
      CreditCardAggregationService.getKPIs()
        .then(function(data) {
          vm.kpis = data;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load dashboard data';
          vm.loading = false;
        });
    };
    vm.loadKPIs();
    var refreshInterval = $timeout(function refresh() {
      vm.loadKPIs();
      refreshInterval = $timeout(refresh, 30000);
    }, 30000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $timeout.cancel(refreshInterval);
      }
    });
  }
})();