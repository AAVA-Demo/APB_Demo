(function() {
  'use strict';
  angular.module('app.dashboard')
    .controller('DashboardController', ['$scope', '$interval', 'CreditCardService', 'DataRefreshFactory', function($scope, $interval, CreditCardService, DataRefreshFactory) {
      var vm = this;
      vm.dashboard = {
        kpis: {},
        cards: [],
        isLoading: true,
        lastRefresh: null
      };
      function loadDashboardData() {
        vm.dashboard.isLoading = true;
        CreditCardService.getDashboardData()
          .then(function(data) {
            vm.dashboard.kpis = data.kpis;
            vm.dashboard.cards = data.cards;
            vm.dashboard.lastRefresh = new Date();
            vm.dashboard.isLoading = false;
          })
          .catch(function(error) {
            console.error('Failed to load dashboard data:', error);
            vm.dashboard.isLoading = false;
          });
      }
      loadDashboardData();
      var refreshInterval = DataRefreshFactory.startAutoRefresh(loadDashboardData, 10000);
      $scope.$on('$destroy', function() {
        DataRefreshFactory.stopAutoRefresh(refreshInterval);
      });
    }]);
})();