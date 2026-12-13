(function() {
  'use strict';
  angular.module('kpiDashboard.module').controller('KPIDashboardController', ['KPIDashboardService', 'AuthService', '$scope', '$interval', function(KPIDashboardService, AuthService, $scope, $interval) {
    var vm = this;
    vm.dashboard = {};
    vm.loading = true;
    var refreshInterval;
    function loadDashboard() {
      AuthService.isAuthenticated().then(function(auth) {
        return KPIDashboardService.getKPIDashboard(auth.userId);
      }).then(function(data) {
        vm.dashboard = data;
        vm.loading = false;
      }).catch(function() {
        vm.loading = false;
      });
    }
    loadDashboard();
    refreshInterval = $interval(loadDashboard, 60000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) { $interval.cancel(refreshInterval); }
    });
  }]);
})();