(function() {
  'use strict';
  angular.module('app.dashboard')
    .controller('DashboardController', ['$scope', '$interval', 'KpiAggregationService', 'CreditCardDataFactory', function($scope, $interval, KpiAggregationService, CreditCardDataFactory) {
      const vm = this;
      vm.kpiData = null;
      vm.cards = [];
      vm.loading = true;
      vm.error = null;
      let refreshInterval;
      vm.loadDashboard = function() {
        vm.loading = true;
        vm.error = null;
        KpiAggregationService.getKpiSummary()
          .then(kpiSummary => {
            vm.kpiData = kpiSummary;
            vm.loading = false;
            $scope.$apply();
          })
          .catch(error => {
            vm.error = 'Failed to load dashboard data. Please try again.';
            vm.loading = false;
            console.error('Dashboard load error:', error);
            $scope.$apply();
          });
        CreditCardDataFactory.fetchAllCards()
          .then(cards => {
            vm.cards = cards;
            $scope.$apply();
          })
          .catch(error => {
            console.error('Error loading cards:', error);
          });
      };
      vm.loadDashboard();
      refreshInterval = $interval(function() {
        vm.loadDashboard();
      }, 30000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();