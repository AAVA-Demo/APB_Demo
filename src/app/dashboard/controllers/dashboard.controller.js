(function() {
  'use strict';
  angular.module('dashboardModule')
    .controller('dashboardController', ['dashboardService', 'realtimeService', 'authService', '$scope', function(dashboardService, realtimeService, authService, $scope) {
      var vm = this;
      vm.kpis = null;
      vm.loading = true;
      vm.error = null;
      vm.user = null;
      vm.init = function() {
        authService.getCurrentUser().then(function(user) {
          vm.user = user;
          return dashboardService.getKPIs();
        }).then(function(kpis) {
          vm.kpis = kpis;
          vm.loading = false;
          realtimeService.startPolling(function(updatedKpis) {
            $scope.$apply(function() {
              vm.kpis = updatedKpis;
            });
          });
        }).catch(function(error) {
          vm.error = 'Failed to load dashboard data';
          vm.loading = false;
        });
      };
      vm.init();
      $scope.$on('$destroy', function() {
        realtimeService.stopPolling();
      });
    }]);
})();