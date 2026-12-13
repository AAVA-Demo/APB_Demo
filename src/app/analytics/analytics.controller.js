(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .controller('AnalyticsController', ['$scope', 'AnalyticsService', 'CategoryService', 'TrendService', function($scope, AnalyticsService, CategoryService, TrendService) {
      var vm = this;
      vm.transactions = [];
      vm.categorySpends = [];
      vm.monthlyTrends = [];
      vm.selectedPeriod = '12months';
      vm.isLoading = false;
      vm.errorMessage = null;
      vm.categoryChartData = null;
      vm.trendChartData = null;
      vm.selectedCategory = null;
      vm.selectCategory = function(category) {
        vm.selectedCategory = category;
        vm.categoryTransactions = vm.transactions.filter(function(t) {
          return t.category === category.category;
        });
      };
      function loadAnalytics() {
        vm.isLoading = true;
        vm.errorMessage = null;
        AnalyticsService.getTransactions(vm.selectedPeriod).then(function(transactions) {
          vm.transactions = transactions;
          vm.categorySpends = CategoryService.aggregateByCategory(transactions);
          vm.monthlyTrends = TrendService.computeMonthlyTrends(transactions);
          vm.categoryChartData = {
            labels: vm.categorySpends.map(function(c) { return c.category; }),
            data: vm.categorySpends.map(function(c) { return c.totalAmount; })
          };
          vm.trendChartData = {
            labels: vm.monthlyTrends.map(function(t) { return t.month; }),
            data: vm.monthlyTrends.map(function(t) { return t.totalSpend; })
          };
          vm.isLoading = false;
        }).catch(function(error) {
          vm.isLoading = false;
          vm.errorMessage = 'Failed to load analytics data. Please try again.';
        });
      }
      loadAnalytics();
      $scope.$watch('vm.selectedPeriod', function(newVal, oldVal) {
        if (newVal !== oldVal) {
          loadAnalytics();
        }
      });
    }]);
})();