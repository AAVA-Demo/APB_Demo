(function() {
  'use strict';
  angular.module('spendingAnalyticsModule')
    .controller('AnalyticsDashboardController', ['$scope', 'TransactionDataService', 'CategoryClassificationService', 'AnalyticsEngineService', 'AuthenticationService', function($scope, TransactionDataService, CategoryClassificationService, AnalyticsEngineService, AuthenticationService) {
      var vm = this;
      vm.transactions = [];
      vm.categoryData = null;
      vm.trendData = null;
      vm.loading = true;
      vm.error = null;
      vm.selectedCategory = null;
      vm.init = function() {
        AuthenticationService.authenticateUser()
          .then(function(authData) {
            vm.user = authData.user;
            return TransactionDataService.getTransactions(vm.user.userId, 12);
          })
          .then(function(transactions) {
            vm.transactions = CategoryClassificationService.classifyTransactions(transactions);
            return AnalyticsEngineService.computeCategorySpending(vm.transactions);
          })
          .then(function(categoryData) {
            vm.categoryData = categoryData;
            vm.prepareCategoryChart();
            return AnalyticsEngineService.computeMonthlyTrends(vm.transactions);
          })
          .then(function(trendData) {
            vm.trendData = trendData;
            vm.prepareTrendChart();
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics';
            vm.loading = false;
          });
      };
      vm.prepareCategoryChart = function() {
        vm.categoryLabels = Object.keys(vm.categoryData.categorySpending);
        vm.categoryValues = Object.values(vm.categoryData.categorySpending);
        vm.categoryColors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
      };
      vm.prepareTrendChart = function() {
        vm.trendLabels = vm.trendData.map(function(d) { return d.month; });
        vm.trendValues = [vm.trendData.map(function(d) { return d.amount; })];
        vm.trendSeries = ['Monthly Spend'];
      };
      vm.filterByCategory = function(category) {
        vm.selectedCategory = category;
        var filtered = vm.transactions.filter(function(t) {
          return t.category === category;
        });
        AnalyticsEngineService.computeMonthlyTrends(filtered)
          .then(function(trendData) {
            vm.trendData = trendData;
            vm.prepareTrendChart();
          });
      };
      vm.clearFilter = function() {
        vm.selectedCategory = null;
        AnalyticsEngineService.computeMonthlyTrends(vm.transactions)
          .then(function(trendData) {
            vm.trendData = trendData;
            vm.prepareTrendChart();
          });
      };
      vm.init();
    }]);
})();