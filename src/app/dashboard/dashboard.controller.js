(function() {
  'use strict';
  angular.module('creditCardApp').controller('DashboardController', ['CreditCardService', 'TransactionProcessingService', '$scope', '$interval', function(CreditCardService, TransactionProcessingService, $scope, $interval) {
    var vm = this;
    vm.kpis = [];
    vm.loading = true;
    vm.error = null;
    function loadKPIs() {
      CreditCardService.getKPIs().then(function(data) {
        vm.kpis = [
          {label: 'Monthly Spend', value: data.monthlySpend, icon: 'glyphicon-usd', trend: 'up', trendPercentage: 5.2},
          {label: 'Total Credit Limit', value: data.totalCreditLimit, icon: 'glyphicon-credit-card', trend: 'neutral', trendPercentage: 0},
          {label: 'Available Credit', value: data.availableCredit, icon: 'glyphicon-ok-circle', trend: 'down', trendPercentage: 2.1},
          {label: 'Outstanding Amount', value: data.outstandingAmount, icon: 'glyphicon-exclamation-sign', trend: 'up', trendPercentage: 3.8}
        ];
        vm.loading = false;
        $scope.$apply();
      }).catch(function(err) {
        vm.error = 'Failed to load dashboard data';
        vm.loading = false;
        $scope.$apply();
      });
    }
    loadKPIs();
    var refreshInterval = $interval(loadKPIs, 30000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
  }]);
})();