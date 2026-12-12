(function() {
  'use strict';
  angular.module('app.dashboard').controller('DashboardController', ['DashboardService', 'AuthService', '$scope', '$interval', function(DashboardService, AuthService, $scope, $interval) {
    var vm = this;
    vm.kpis = {};
    vm.loading = true;
    vm.error = null;
    function init() {
      AuthService.verifySession().then(function(session) {
        loadKpis();
        $interval(function() {
          loadKpis();
        }, 30000);
      }).catch(function(error) {
        vm.error = 'Authentication failed';
        vm.loading = false;
      });
    }
    function loadKpis() {
      DashboardService.loadKpis().then(function(kpis) {
        vm.kpis = kpis;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load KPIs';
        vm.loading = false;
      });
    }
    init();
  }]);
})();