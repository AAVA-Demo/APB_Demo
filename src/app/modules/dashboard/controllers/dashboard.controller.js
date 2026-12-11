(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .controller('DashboardController', ['$scope', 'DashboardApiService', 'KpiAggregatorFactory', 'DataRefreshService', function($scope, DashboardApiService, KpiAggregatorFactory, DataRefreshService) {
      var vm = this;
      vm.kpis = {};
      vm.loading = true;
      vm.error = null;
      vm.lastUpdated = null;
      function loadDashboardData() {
        vm.loading = true;
        vm.error = null;
        DashboardApiService.getCards()
          .then(function(cards) {
            vm.kpis = KpiAggregatorFactory.calculateKpis(cards);
            vm.lastUpdated = new Date();
            vm.loading = false;
          })
          .catch(function(err) {
            vm.error = 'Failed to load dashboard data. Please try again.';
            vm.loading = false;
            console.error('Dashboard load error:', err);
          });
      }
      loadDashboardData();
      DataRefreshService.start();
      $scope.$on('dashboard:refresh', function() {
        loadDashboardData();
      });
      $scope.$on('$destroy', function() {
        DataRefreshService.stop();
      });
    }]);
})();