(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .controller('AnalyticsController', ['$scope', 'TransactionService', 'CategoryService', 'AnalyticsEngineFactory', function($scope, TransactionService, CategoryService, AnalyticsEngineFactory) {
      const vm = this;
      vm.analyticsSummary = null;
      vm.loading = true;
      vm.error = null;
      vm.selectedMonths = 12;
      const loadAnalytics = () => {
        vm.loading = true;
        let transactions, categories;
        TransactionService.fetchTransactions(vm.selectedMonths)
          .then(txns => {
            transactions = txns;
            return CategoryService.getCategories();
          })
          .then(cats => {
            categories = cats;
            vm.analyticsSummary = AnalyticsEngineFactory.aggregateData(transactions, categories);
            vm.loading = false;
            $scope.$broadcast('analyticsDataReady', vm.analyticsSummary);
          })
          .catch(err => {
            vm.error = 'Failed to load analytics data';
            vm.loading = false;
            console.error(err);
          });
      };
      loadAnalytics();
      vm.refreshAnalytics = () => {
        loadAnalytics();
      };
    }]);
})();