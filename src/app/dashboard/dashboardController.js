(function() {
  'use strict';
  angular.module('app.dashboard')
  .controller('DashboardController', ['$scope', 'dashboardService', 'kpiAggregator', 'authService', function($scope, dashboardService, kpiAggregator, authService) {
    const vm = this;
    vm.loading = true;
    vm.dashboardKPI = {};
    vm.cards = [];
    vm.lastUpdated = null;
    function loadDashboard() {
      const userId = authService.getUserId();
      dashboardService.getDashboardData(userId)
        .then(function(cards) {
          vm.cards = cards;
          vm.dashboardKPI = kpiAggregator.calculateKPIs(cards);
          vm.lastUpdated = new Date();
          vm.loading = false;
          $scope.$apply();
        })
        .catch(function(error) {
          console.error('Dashboard load error:', error);
          vm.loading = false;
          $scope.$apply();
        });
    }
    loadDashboard();
    const refreshTimer = dashboardService.startAutoRefresh(function() {
      loadDashboard();
    });
    $scope.$on('$destroy', function() {
      dashboardService.stopAutoRefresh();
    });
  }]);
})();