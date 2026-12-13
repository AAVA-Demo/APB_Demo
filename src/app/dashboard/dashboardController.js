(function() {
  'use strict';
  angular.module('dashboardModule')
    .controller('DashboardController', ['dashboardService', 'authService', '$interval', '$scope', function(dashboardService, authService, $interval, $scope) {
      var vm = this;
      vm.kpiData = {};
      vm.creditCards = [];
      vm.loading = true;
      vm.lastUpdated = null;
      var refreshInterval;

      function init() {
        authService.validateSession()
          .then(function(user) {
            vm.user = user;
            loadDashboardData();
            refreshInterval = $interval(function() {
              loadDashboardData();
            }, 10000);
          })
          .catch(function(error) {
            console.error('Authentication failed', error);
            vm.loading = false;
          });
      }

      function loadDashboardData() {
        dashboardService.loadDashboardData()
          .then(function(data) {
            vm.kpiData = data.kpi;
            vm.creditCards = data.cards;
            vm.lastUpdated = new Date();
            vm.loading = false;
          })
          .catch(function(error) {
            console.error('Failed to load dashboard data', error);
            vm.loading = false;
          });
      }

      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });

      init();
    }]);
})();