(function() {
  'use strict';
  angular.module('dashboard.module').controller('DashboardController', ['DashboardService', 'AuthService', '$scope', '$interval', function(DashboardService, AuthService, $scope, $interval) {
    var vm = this;
    vm.kpis = {};
    vm.loading = true;
    var refreshInterval;
    function loadKPIs() {
      AuthService.isAuthenticated().then(function(auth) {
        return DashboardService.getDashboardKPIs(auth.userId);
      }).then(function(data) {
        vm.kpis = data;
        vm.loading = false;
      }).catch(function() {
        vm.loading = false;
      });
    }
    loadKPIs();
    refreshInterval = $interval(loadKPIs, 60000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) { $interval.cancel(refreshInterval); }
    });
  }]);
})();