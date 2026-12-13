(function() {
  'use strict';
  angular.module('creditCard.dashboard').controller('DashboardController', ['$scope', '$interval', 'DashboardAggregatorService', function($scope, $interval, DashboardAggregatorService) {
    var vm = this;
    vm.kpis = {};
    vm.loading = true;
    vm.error = null;
    activate();
    function activate() {
      loadKPIs();
      var refreshInterval = $interval(function() {
        loadKPIs();
      }, 30000);
      $scope.$on('$destroy', function() {
        $interval.cancel(refreshInterval);
      });
    }
    function loadKPIs() {
      vm.loading = true;
      DashboardAggregatorService.getKPIs().then(function(kpis) {
        vm.kpis = kpis;
        vm.loading = false;
        vm.error = null;
      }).catch(function(error) {
        vm.error = 'Failed to load dashboard data';
        vm.loading = false;
      });
    }
  }]);
})();