(function() {
  'use strict';
  angular.module('dashboardModule').controller('DashboardController', ['$scope', '$interval', 'KPIService', function($scope, $interval, KPIService) {
    var vm = this;
    vm.kpis = {};
    vm.loading = true;
    vm.error = null;
    var refreshInterval;
    function loadKPIs() {
      vm.loading = true;
      vm.error = null;
      KPIService.getKPIs().then(function(data) {
        vm.kpis = data;
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load dashboard data. Please try again.';
        vm.loading = false;
        console.error('KPI load error:', err);
      });
    }
    loadKPIs();
    refreshInterval = $interval(function() {
      loadKPIs();
    }, 300000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
    vm.retry = function() {
      loadKPIs();
    };
  }]);
})();