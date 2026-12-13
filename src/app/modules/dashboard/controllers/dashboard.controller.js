(function() {
  'use strict';
  angular.module('app.dashboard')
    .controller('DashboardController', ['DashboardService', 'AuthService', '$scope', '$interval', function(DashboardService, AuthService, $scope, $interval) {
      var vm = this;
      vm.kpis = {};
      vm.cards = [];
      vm.loading = true;
      vm.error = null;
      var refreshInterval;
      function loadData() {
        vm.loading = true;
        AuthService.validateSession().then(function() {
          return DashboardService.loadDashboardData('user-123');
        }).then(function(data) {
          vm.kpis = data.kpis;
          vm.cards = data.cards;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load dashboard data';
          vm.loading = false;
        });
      }
      loadData();
      refreshInterval = $interval(function() {
        loadData();
      }, 300000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();