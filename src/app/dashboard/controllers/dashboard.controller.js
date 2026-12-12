(function() {
  'use strict';
  angular.module('dashboardModule').controller('DashboardController', ['$scope', 'CreditCardService', 'KPIAggregationService', 'AuthService', DashboardController]);
  function DashboardController($scope, CreditCardService, KPIAggregationService, AuthService) {
    var vm = this;
    vm.creditCards = [];
    vm.kpis = { totalMonthlySpend: 0, totalCreditLimit: 0, totalAvailableCredit: 0, totalOutstandingAmount: 0 };
    vm.isLoading = true;
    vm.error = null;
    vm.previousMonthSpend = 28000;
    vm.init = function() {
      var userId = AuthService.getUserId();
      if (!userId) {
        vm.error = 'User not authenticated';
        vm.isLoading = false;
        return;
      }
      CreditCardService.getAllCards(userId).then(function(cards) {
        vm.creditCards = cards;
        vm.kpis = KPIAggregationService.calculateKPIs(cards);
        vm.isLoading = false;
        $scope.$apply();
      }).catch(function(err) {
        vm.error = 'Failed to load credit card data: ' + err;
        vm.isLoading = false;
        $scope.$apply();
      });
    };
    vm.onRefresh = function() {
      vm.isLoading = true;
      vm.error = null;
      vm.init();
    };
    vm.getSpendTrend = function() {
      if (vm.kpis.totalMonthlySpend > vm.previousMonthSpend) {
        return 'up';
      } else if (vm.kpis.totalMonthlySpend < vm.previousMonthSpend) {
        return 'down';
      }
      return 'stable';
    };
    vm.getSpendTrendIcon = function() {
      var trend = vm.getSpendTrend();
      if (trend === 'up') return '↑';
      if (trend === 'down') return '↓';
      return '→';
    };
    vm.getSpendTrendColor = function() {
      var trend = vm.getSpendTrend();
      if (trend === 'up') return 'red';
      if (trend === 'down') return 'green';
      return 'gray';
    };
    vm.init();
  }
})();