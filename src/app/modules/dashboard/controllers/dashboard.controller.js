(function() {
  'use strict';
  angular.module('app.dashboard')
    .controller('DashboardController', ['$scope', 'CreditCardService', 'KPIAggregationFactory', 'RefreshService', function($scope, CreditCardService, KPIAggregationFactory, RefreshService) {
      const vm = this;
      vm.cards = [];
      vm.kpiData = {};
      vm.isLoading = false;
      vm.errorMessage = '';
      vm.loadDashboardData = function() {
        vm.isLoading = true;
        vm.errorMessage = '';
        CreditCardService.getAllCards()
          .then(function(cards) {
            vm.cards = cards;
            return KPIAggregationFactory.computeKPIs(cards);
          })
          .then(function(kpiData) {
            vm.kpiData = kpiData;
            vm.isLoading = false;
            $scope.$apply();
          })
          .catch(function(error) {
            vm.errorMessage = 'Failed to load dashboard data. Please try again.';
            vm.isLoading = false;
            console.error('Dashboard load error:', error);
            $scope.$apply();
          });
      };
      vm.loadDashboardData();
      RefreshService.startAutoRefresh(vm.loadDashboardData, 60000);
      $scope.$on('$destroy', function() {
        RefreshService.stopAutoRefresh();
      });
    }]);
})();