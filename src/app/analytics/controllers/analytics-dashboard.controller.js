(function() {
  'use strict';
  angular.module('app.analytics')
    .controller('AnalyticsDashboardController', ['CategoryService', 'TransactionDataFactory', '$scope', function(CategoryService, TransactionDataFactory, $scope) {
      var vm = this;
      vm.analyticsData = null;
      vm.loading = true;
      vm.error = null;
      vm.loadAnalytics = function() {
        vm.loading = true;
        TransactionDataFactory.fetchTransactions()
          .then(function(transactions) {
            vm.analyticsData = CategoryService.calculateCategorySpending(transactions);
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data';
            vm.loading = false;
          });
      };
      vm.loadAnalytics();
    }]);
})();