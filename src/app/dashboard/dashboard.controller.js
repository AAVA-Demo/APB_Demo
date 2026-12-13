(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('DashboardController', ['$scope', '$interval', 'AuthService', 'DataAggregationService', function($scope, $interval, AuthService, DataAggregationService) {
      var vm = this;
      vm.loading = true;
      vm.error = null;
      vm.dashboardKpi = {};
      vm.loadDashboard = function() {
        vm.loading = true;
        vm.error = null;
        AuthService.validateSession().then(function() {
          return DataAggregationService.fetchDashboardKpis();
        }).then(function(kpis) {
          vm.dashboardKpi = kpis;
          vm.loading = false;
        }).catch(function(err) {
          vm.error = 'Unable to load dashboard data. Please try again.';
          vm.loading = false;
        });
      };
      vm.refresh = function() {
        vm.loadDashboard();
      };
      vm.loadDashboard();
      var refreshInterval = $interval(function() {
        vm.loadDashboard();
      }, 30000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) $interval.cancel(refreshInterval);
      });
    }]);
})();