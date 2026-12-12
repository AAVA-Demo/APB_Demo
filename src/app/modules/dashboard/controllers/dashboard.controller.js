(function() {
  'use strict';
  angular.module('dashboard.module')
    .controller('DashboardController', ['$scope', '$interval', 'DashboardService', 'AggregationService', function($scope, $interval, DashboardService, AggregationService) {
      var vm = this;
      vm.dashboardViewModel = {
        kpis: {
          monthlySpend: 0,
          totalCreditLimit: 0,
          availableCredit: 0,
          outstandingAmount: 0,
          lastUpdated: null
        },
        cardCount: 0,
        isLoading: true,
        lastRefreshTime: null
      };
      var refreshInterval;
      function loadDashboardData() {
        vm.dashboardViewModel.isLoading = true;
        DashboardService.getKPIData()
          .then(function(data) {
            var balances = data.balances;
            var aggregated = AggregationService.aggregateBalances(balances);
            var monthlySpend = DashboardService.calculateMonthlySpend(balances);
            vm.dashboardViewModel.kpis = {
              monthlySpend: monthlySpend,
              totalCreditLimit: aggregated.totalCreditLimit,
              availableCredit: aggregated.totalAvailableCredit,
              outstandingAmount: aggregated.totalOutstanding,
              lastUpdated: data.lastUpdated
            };
            vm.dashboardViewModel.cardCount = aggregated.cardCount;
            vm.dashboardViewModel.lastRefreshTime = new Date();
            vm.dashboardViewModel.isLoading = false;
          })
          .catch(function(error) {
            console.error('Failed to load dashboard data:', error);
            vm.dashboardViewModel.isLoading = false;
          });
      }
      function startAutoRefresh() {
        refreshInterval = $interval(function() {
          loadDashboardData();
        }, 30000);
      }
      function init() {
        loadDashboardData();
        startAutoRefresh();
      }
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
      init();
    }]);
})();