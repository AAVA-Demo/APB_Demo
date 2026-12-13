(function() {
  'use strict';
  angular.module('app.dashboard')
    .controller('DashboardController', ['$scope', '$interval', 'KPIAggregationService', 'CreditCardDataService', 'AuthService', function($scope, $interval, KPIAggregationService, CreditCardDataService, AuthService) {
      const vm = this;
      vm.kpis = {};
      vm.isLoading = false;
      vm.error = null;
      vm.lastRefreshTime = null;
      let refreshInterval;
      vm.loadDashboard = function(skipCache) {
        vm.isLoading = true;
        vm.error = null;
        CreditCardDataService.getAllCards(skipCache)
          .then(function(cards) {
            vm.kpis = KPIAggregationService.calculateKPIs(cards);
            vm.lastRefreshTime = new Date();
            vm.isLoading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data. Please try again.';
            vm.isLoading = false;
          });
      };
      vm.refresh = function() {
        vm.loadDashboard(true);
      };
      vm.loadDashboard(false);
      refreshInterval = $interval(function() {
        vm.loadDashboard(true);
      }, 300000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();