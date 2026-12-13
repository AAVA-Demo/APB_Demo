(function() {
  'use strict';
  angular.module('dashboardModule')
    .controller('DashboardController', ['DashboardService', '$interval', '$scope', function(DashboardService, $interval, $scope) {
      var vm = this;
      vm.kpiData = null;
      vm.loading = true;
      vm.error = null;
      vm.loadData = function() {
        vm.loading = true;
        vm.error = null;
        DashboardService.loadKpiData()
          .then(function(data) {
            vm.kpiData = data;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data. Using mock data.';
            vm.loading = false;
            vm.kpiData = {
              monthlySpend: { title: 'Monthly Spend', value: 12450.50, format: 'currency', trend: 'up', trendValue: 8.5, icon: 'glyphicon-credit-card' },
              totalCreditLimit: { title: 'Total Credit Limit', value: 150000, format: 'currency', trend: 'neutral', trendValue: 0, icon: 'glyphicon-stats' },
              availableCredit: { title: 'Available Credit', value: 125500, format: 'currency', trend: 'down', trendValue: -5.2, icon: 'glyphicon-ok-circle' },
              outstandingAmount: { title: 'Outstanding Amount', value: 24500, format: 'currency', trend: 'up', trendValue: 12.3, icon: 'glyphicon-exclamation-sign' },
              creditUtilization: 16.33,
              lastUpdated: new Date()
            };
          });
      };
      vm.loadData();
      var refreshInterval = $interval(function() {
        DashboardService.refreshKpiData()
          .then(function(data) {
            vm.kpiData = data;
          })
          .catch(function(error) {
            console.error('Auto-refresh failed:', error);
          });
      }, 30000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();