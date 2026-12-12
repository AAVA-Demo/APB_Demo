(function() {
  'use strict';
  angular.module('app.dashboard').controller('DashboardController', ['KPIAggregationService', 'AuthService', '$scope', '$interval', function(KPIAggregationService, AuthService, $scope, $interval) {
    var vm = this;
    vm.kpis = [];
    vm.loading = true;
    vm.error = null;
    function loadKPIData() {
      vm.loading = true;
      AuthService.validateSession().then(function(authResult) {
        if (authResult.authenticated) {
          return KPIAggregationService.getKPIData();
        } else {
          throw new Error('Authentication failed');
        }
      }).then(function(data) {
        vm.kpis = [
          { label: 'Monthly Spend', value: data.monthlySpend, currency: 'USD', icon: 'glyphicon-usd' },
          { label: 'Total Credit Limit', value: data.totalCreditLimit, currency: 'USD', icon: 'glyphicon-credit-card' },
          { label: 'Available Credit', value: data.availableCredit, currency: 'USD', icon: 'glyphicon-ok-circle' },
          { label: 'Outstanding Amount', value: data.outstandingAmount, currency: 'USD', icon: 'glyphicon-exclamation-sign' }
        ];
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load dashboard data';
        vm.loading = false;
      });
    }
    loadKPIData();
    var refreshInterval = $interval(function() {
      loadKPIData();
    }, 30000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
  }]);
})();