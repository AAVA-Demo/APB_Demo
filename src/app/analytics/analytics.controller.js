(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('AnalyticsController', ['$scope', 'TransactionDataService', 'AggregationService', 'CategoryService', function($scope, TransactionDataService, AggregationService, CategoryService) {
      var vm = this;
      vm.analyticsData = [];
      vm.selectedCategoryDetails = null;
      vm.loading = true;
      vm.error = null;
      vm.filters = {cardId: '', dateRange: 12};
      function loadAnalytics() {
        vm.loading = true;
        TransactionDataService.getCategorizedTransactions(vm.filters.dateRange).then(function(transactions) {
          if (vm.filters.cardId) {
            transactions = AggregationService.filterByCard(transactions, vm.filters.cardId);
          }
          var categoryTotals = AggregationService.calculateCategoryTotals(transactions);
          return CategoryService.getCategories().then(function(categories) {
            vm.analyticsData = categoryTotals.map(function(cat) {
              var meta = categories.find(function(c) { return c.name === cat.category; });
              if (meta) {
                cat.icon = meta.icon;
                cat.color = meta.color;
              }
              return cat;
            });
            vm.loading = false;
            $scope.$apply();
          });
        }).catch(function(error) {
          vm.error = 'Failed to load analytics data';
          vm.loading = false;
          $scope.$apply();
        });
      }
      vm.onCategorySelected = function(category) {
        TransactionDataService.getCategorizedTransactions(vm.filters.dateRange).then(function(transactions) {
          var filtered = AggregationService.filterByCategory(transactions, category);
          vm.selectedCategoryDetails = {
            category: category,
            transactions: filtered,
            totalAmount: filtered.reduce(function(sum, t) { return sum + t.amount; }, 0)
          };
          $scope.$apply();
        });
      };
      vm.applyFilters = function() {
        loadAnalytics();
      };
      loadAnalytics();
    }]);
})();