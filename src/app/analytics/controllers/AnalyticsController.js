(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .controller('AnalyticsController', AnalyticsController);
  AnalyticsController.$inject = ['$scope', '$filter', 'TransactionService', 'TransactionAnalyticsService'];
  function AnalyticsController($scope, $filter, TransactionService, TransactionAnalyticsService) {
    var vm = this;
    vm.chartData = { categoryData: null, trendData: null };
    vm.loading = true;
    vm.error = null;
    activate();
    function activate() {
      var endDate = new Date();
      var startDate = new Date();
      startDate.setMonth(startDate.getMonth() - 12);
      var startStr = $filter('date')(startDate, 'yyyy-MM-dd');
      var endStr = $filter('date')(endDate, 'yyyy-MM-dd');
      TransactionService.getTransactions(startStr, endStr)
        .then(function(transactions) {
          return TransactionAnalyticsService.aggregateByCategory(transactions)
            .then(function(categoryData) {
              vm.chartData.categoryData = categoryData;
              return TransactionAnalyticsService.calculateMonthlyTrends(transactions);
            })
            .then(function(trendData) {
              vm.chartData.trendData = trendData;
              vm.loading = false;
            });
        })
        .catch(function(error) {
          vm.error = 'Failed to load analytics data. Please try again.';
          vm.loading = false;
        });
    }
  }
})();