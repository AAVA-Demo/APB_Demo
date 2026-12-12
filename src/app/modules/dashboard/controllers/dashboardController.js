(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('dashboardController', ['$scope', '$interval', 'dashboardService', 'kpiAggregatorFactory', function($scope, $interval, dashboardService, kpiAggregatorFactory) {
      const vm = this;
      vm.kpis = {};
      vm.loading = true;
      vm.error = null;
      vm.cards = [];
      function loadDashboardData() {
        vm.loading = true;
        dashboardService.fetchAllData().then(function(data) {
          vm.cards = data.cards;
          vm.kpis = kpiAggregatorFactory.calculateKPIs(data.cards, data.monthlySpend);
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load dashboard data. Please try again.';
          vm.loading = false;
          console.error('Dashboard load error:', error);
        });
      }
      vm.refresh = function() {
        loadDashboardData();
      };
      loadDashboardData();
      const refreshInterval = $interval(function() {
        loadDashboardData();
      }, 30000);
      $scope.$on('$destroy', function() {
        $interval.cancel(refreshInterval);
      });
    }]);
})();