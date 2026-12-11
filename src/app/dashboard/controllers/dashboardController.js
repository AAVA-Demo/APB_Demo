(function() {
  'use strict';
  angular.module('dashboard.module')
    .controller('DashboardController', ['$scope', 'creditCardService', 'transactionService', 'dataRefreshService', '$q', DashboardController]);
  function DashboardController($scope, creditCardService, transactionService, dataRefreshService, $q) {
    const vm = this;
    vm.kpi = {};
    vm.loading = true;
    vm.error = null;
    vm.lastUpdated = null;
    const loadDashboardData = () => {
      vm.loading = true;
      vm.error = null;
      $q.all([
        creditCardService.getSummary('user123'),
        transactionService.getMonthlySpend('user123')
      ]).then(([cardSummary, monthlySpend]) => {
        vm.kpi = {
          monthlySpend: monthlySpend.totalSpend || 0,
          totalCreditLimit: cardSummary.totalCreditLimit || 0,
          availableCredit: cardSummary.totalAvailableCredit || 0,
          outstandingAmount: cardSummary.totalOutstanding || 0,
          lastUpdated: new Date()
        };
        vm.lastUpdated = vm.kpi.lastUpdated;
        vm.loading = false;
      }).catch(err => {
        vm.error = 'Failed to load dashboard data. Please try again.';
        vm.loading = false;
        console.error('Dashboard load error:', err);
      });
    };
    loadDashboardData();
    dataRefreshService.startAutoRefresh(loadDashboardData, 30000);
    $scope.$on('$destroy', () => {
      dataRefreshService.stopAutoRefresh();
    });
  }
})();