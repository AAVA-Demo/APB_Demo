(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .controller('DashboardController', ['$scope', '$interval', 'AuthService', 'FinancialAggregationService', function($scope, $interval, AuthService, FinancialAggregationService) {
      var vm = this;
      vm.kpis = {};
      vm.loading = true;
      vm.lastUpdated = null;
      vm.refreshKPIs = function() {
        vm.loading = true;
        AuthService.getCurrentUser().then(function(user) {
          return FinancialAggregationService.getAggregatedData(user.userId);
        }).then(function(data) {
          vm.kpis = data.kpis;
          vm.lastUpdated = data.lastUpdated;
          vm.loading = false;
          $scope.$apply();
        }).catch(function(error) {
          vm.loading = false;
          console.error('Error loading dashboard data:', error);
          $scope.$apply();
        });
      };
      vm.refreshKPIs();
      var refreshInterval = $interval(function() {
        vm.refreshKPIs();
      }, 30000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();