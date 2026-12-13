(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .controller('DashboardController', ['$scope', '$interval', 'CardDataService', 'KpiService', function($scope, $interval, CardDataService, KpiService) {
      var vm = this;
      vm.kpis = {monthlySpend: 0, totalCreditLimit: 0, availableCredit: 0, outstandingAmount: 0};
      vm.cardSummaries = [];
      vm.lastUpdated = null;
      vm.isLoading = false;
      vm.errorMessage = null;
      function loadDashboardData() {
        vm.isLoading = true;
        vm.errorMessage = null;
        CardDataService.getCardSummaries().then(function(summaries) {
          vm.cardSummaries = summaries;
          vm.kpis = KpiService.computeKpis(summaries);
          vm.lastUpdated = new Date();
          vm.isLoading = false;
        }).catch(function(error) {
          vm.isLoading = false;
          vm.errorMessage = 'Failed to load dashboard data. Please try again.';
        });
      }
      loadDashboardData();
      var refreshInterval = $interval(loadDashboardData, 10000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();