(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('CategoryInsightsController', ['$scope', 'TransactionDataService', 'AnalyticsEngine', 'CategoryService', function($scope, TransactionDataService, AnalyticsEngine, CategoryService) {
      var vm = this;
      vm.categoryInsights = [];
      vm.selectedCategoryDetails = null;
      vm.loading = true;
      vm.error = null;
      vm.filters = {cardId: '', dateFrom: null, dateTo: null};
      function loadInsights() {
        vm.loading = true;
        var dateRange = {from: vm.filters.dateFrom, to: vm.filters.dateTo};
        TransactionDataService.getTransactions(dateRange).then(function(transactions) {
          var insights = AnalyticsEngine.aggregateByCategory(transactions);
          vm.categoryInsights = CategoryService.enrichWithMetadata(insights);
          vm.loading = false;
          $scope.$apply();
        }).catch(function(error) {
          vm.error = 'Failed to load category insights';
          vm.loading = false;
          $scope.$apply();
        });
      }
      vm.onCategoryDrillDown = function(category) {
        TransactionDataService.getTransactions({}).then(function(transactions) {
          var filtered = AnalyticsEngine.filterByCategory(transactions, category);
          var monthlyTrend = AnalyticsEngine.calculateMonthlyTrends(filtered);
          vm.selectedCategoryDetails = {
            category: category,
            transactions: filtered,
            monthlyTrend: monthlyTrend,
            totalSpend: filtered.reduce(function(sum, t) { return sum + t.amount; }, 0)
          };
          $scope.$apply();
        });
      };
      vm.applyFilters = function() {
        loadInsights();
      };
      loadInsights();
    }]);
})();