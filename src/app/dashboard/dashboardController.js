(function() {
  'use strict';
  angular.module('creditCardApp').controller('dashboardController', ['$scope', '$interval', 'DashboardService', 'AuthService', function($scope, $interval, DashboardService, AuthService) {
    var vm = this;
    vm.kpiCards = [];
    vm.loading = true;
    vm.lastUpdated = null;
    var refreshInterval;
    function init() {
      if (!AuthService.validateSession()) {
        return;
      }
      loadKPIs();
      refreshInterval = $interval(function() {
        loadKPIs();
      }, 60000);
    }
    function loadKPIs() {
      var userId = AuthService.getUserId();
      DashboardService.getKPIs(userId).then(function(kpiData) {
        vm.kpiCards = transformToKPICards(kpiData);
        vm.lastUpdated = new Date();
        vm.loading = false;
      }).catch(function(error) {
        vm.loading = false;
        console.error('Failed to load KPIs', error);
      });
    }
    function transformToKPICards(kpiData) {
      return [
        {
          label: 'Monthly Spend',
          value: kpiData.monthlySpend,
          formattedValue: '$' + kpiData.monthlySpend.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2}),
          trend: 'neutral',
          icon: 'icon-spend'
        },
        {
          label: 'Total Credit Limit',
          value: kpiData.totalCreditLimit,
          formattedValue: '$' + kpiData.totalCreditLimit.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2}),
          trend: 'neutral',
          icon: 'icon-limit'
        },
        {
          label: 'Available Credit',
          value: kpiData.availableCredit,
          formattedValue: '$' + kpiData.availableCredit.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2}),
          trend: 'up',
          icon: 'icon-available'
        },
        {
          label: 'Outstanding Amount',
          value: kpiData.outstandingAmount,
          formattedValue: '$' + kpiData.outstandingAmount.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2}),
          trend: 'down',
          icon: 'icon-outstanding'
        }
      ];
    }
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
    init();
  }]);
})();