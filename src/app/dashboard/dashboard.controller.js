(function() {
  'use strict';
  angular.module('dashboardModule').controller('DashboardController', ['KPIService', 'AuthService', '$scope', '$interval', function(KPIService, AuthService, $scope, $interval) {
    var vm = this;
    vm.kpis = {};
    vm.loading = true;
    vm.error = null;
    vm.init = function() {
      var user = AuthService.getCurrentUser();
      vm.loadKPIs(user.userId);
      $interval(function() {
        vm.loadKPIs(user.userId);
      }, 30000);
    };
    vm.loadKPIs = function(userId) {
      vm.loading = true;
      KPIService.getKPIs(userId).then(function(data) {
        vm.kpis = data;
        vm.loading = false;
      }, function(error) {
        vm.error = 'Failed to load KPIs';
        vm.loading = false;
      });
    };
    vm.init();
  }]);
})();