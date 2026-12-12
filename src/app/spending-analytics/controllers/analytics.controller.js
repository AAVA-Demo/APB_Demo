(function() {
  'use strict';
  angular.module('creditCardApp.spendingAnalytics')
    .controller('AnalyticsController', ['AnalyticsService', 'TransactionDataService', '$scope', function(AnalyticsService, TransactionDataService, $scope) {
      const vm = this;
      vm.analyticsData = null;
      vm.loading = true;
      vm.error = null;
      vm.selectedCategory = null;
      vm.filteredTransactions = [];
      vm.selectCategory = selectCategory;
      vm.clearFilter = clearFilter;
      init();
      function init() {
        loadAnalytics();
      }
      function loadAnalytics() {
        vm.loading = true;
        vm.error = null;
        AnalyticsService.getSpendingAnalytics()
          .then(function(data) {
            vm.analyticsData = data;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data. Please try again.';
            vm.loading = false;
          });
      }
      function selectCategory(category) {
        vm.selectedCategory = category;
        vm.filteredTransactions = vm.analyticsData.transactions.filter(function(t) {
          return t.category === category;
        });
      }
      function clearFilter() {
        vm.selectedCategory = null;
        vm.filteredTransactions = [];
      }
    }]);
})();