(function() {
  'use strict';
  angular.module('dashboardModule').controller('DashboardController', ['DashboardService', 'AuthService', '$scope', function(DashboardService, AuthService, $scope) {
    var vm = this;
    vm.kpis = null;
    vm.isLoading = true;
    vm.error = null;
    function init() {
      AuthService.validateSession().then(function(session) {
        return DashboardService.fetchDashboardKPIs(session.userId, session.token);
      }).then(function(kpis) {
        vm.kpis = kpis;
        vm.isLoading = false;
        $scope.$apply();
      }).catch(function(error) {
        vm.error = 'Failed to load dashboard data';
        vm.isLoading = false;
        $scope.$apply();
      });
    }
    init();
  }]);
})();