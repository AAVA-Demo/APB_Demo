(function() {
  'use strict';
  angular.module('analytics.module')
    .controller('TrendAnalysisController', ['$scope', 'analyticsEngineService', 'transactionService', TrendAnalysisController]);
  function TrendAnalysisController($scope, analyticsEngineService, transactionService) {
    const vm = this;
    vm.loading = true;
    vm.error = null;
    vm.trends = [];
    const init = () => {
      transactionService.getTransactions('user123', 12).then(transactions => {
        vm.trends = analyticsEngineService.calculateMonthlyTrends(transactions);
        vm.loading = false;
      }).catch(err => {
        vm.error = 'Failed to load trend data.';
        vm.loading = false;
        console.error('Trend analysis error:', err);
      });
    };
    init();
  }
})();