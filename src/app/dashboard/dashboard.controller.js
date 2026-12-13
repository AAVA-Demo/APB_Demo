(function() {
  'use strict';
  angular.module('app.dashboard').controller('DashboardController', ['$scope', 'KPIService', 'RefreshService', function($scope, KPIService, RefreshService) {
    const vm = this;
    vm.kpis = [];
    vm.loading = true;
    vm.error = null;
    vm.lastUpdated = null;
    let refreshPromise = null;
    function loadKPIs() {
      vm.loading = true;
      vm.error = null;
      KPIService.getKPIs().then(function(data) {
        vm.kpis = [
          { title: 'Monthly Spend', value: data.monthlySpend, unit: 'USD', icon: 'fa-shopping-cart', trend: 'neutral' },
          { title: 'Total Credit Limit', value: data.totalCreditLimit, unit: 'USD', icon: 'fa-credit-card', trend: 'neutral' },
          { title: 'Available Credit', value: data.availableCredit, unit: 'USD', icon: 'fa-check-circle', trend: 'up' },
          { title: 'Outstanding Amount', value: data.outstandingAmount, unit: 'USD', icon: 'fa-exclamation-triangle', trend: 'down' }
        ];
        vm.lastUpdated = new Date();
        vm.loading = false;
      }, function(error) {
        vm.error = 'Failed to load dashboard data. Please try again later.';
        vm.loading = false;
      });
    }
    loadKPIs();
    refreshPromise = RefreshService.startAutoRefresh(function() {
      loadKPIs();
    }, 60000);
    $scope.$on('$destroy', function() {
      RefreshService.stopAutoRefresh(refreshPromise);
    });
  }]);
})();