(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .controller('AnalyticsController', ['$scope', 'TransactionService', 'AnalyticsEngineService', function($scope, TransactionService, AnalyticsEngineService) {
      const vm = this;
      vm.categoryData = [];
      vm.trendData = [];
      vm.loading = true;
      vm.error = null;
      const loadAnalytics = () => {
        vm.loading = true;
        TransactionService.getTransactions(12)
          .then(transactions => {
            const processed = AnalyticsEngineService.processTransactions(transactions);
            vm.categoryData = processed.categoryData;
            vm.trendData = processed.trendData;
            vm.loading = false;
            vm.error = null;
          })
          .catch(error => {
            vm.error = 'Failed to load analytics data. Please try again.';
            vm.loading = false;
          });
      };
      loadAnalytics();
    }]);
})();