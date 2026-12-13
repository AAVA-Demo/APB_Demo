(function() {
  'use strict';
  angular.module('app.dashboard')
    .controller('DashboardController', ['$scope', '$interval', 'AuthService', 'KpiService', 'DataAggregationService', function($scope, $interval, AuthService, KpiService, DataAggregationService) {
      var vm = this;
      vm.loading = true;
      vm.kpiData = {};
      vm.lastUpdated = null;
      var refreshInterval;
      function loadDashboard() {
        vm.loading = true;
        AuthService.validateSession().then(function(user) {
          return KpiService.fetchCardSummaries(user.userId);
        }).then(function(cardSummaries) {
          vm.kpiData = DataAggregationService.aggregateKpis(cardSummaries);
          vm.lastUpdated = new Date().toISOString();
          vm.loading = false;
        }).catch(function(err) {
          console.error('Dashboard load error:', err);
          vm.loading = false;
        });
      }
      vm.refresh = function() {
        loadDashboard();
      };
      loadDashboard();
      refreshInterval = $interval(function() {
        loadDashboard();
      }, 30000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) $interval.cancel(refreshInterval);
      });
    }]);
})();