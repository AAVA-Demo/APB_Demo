(function() {
  'use strict';
  angular.module('analyticsModule').controller('AnalyticsController', ['$scope', '$routeParams', '$location', '$filter', 'transactionService', 'categoryService', 'analyticsEngine', function($scope, $routeParams, $location, $filter, transactionService, categoryService, analyticsEngine) {
    var vm = this;
    vm.categorySummaries = [];
    vm.transactions = [];
    vm.selectedCategory = $routeParams.category || null;
    vm.loading = true;
    vm.error = null;
    vm.categories = categoryService.getCategories();
    vm.filter = {
      cardIds: [],
      startDate: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
      endDate: new Date(),
      categories: []
    };
    function loadAnalytics() {
      vm.loading = true;
      transactionService.getTransactions(vm.filter).then(function(transactions) {
        var categorized = categoryService.categorizeTransactions(transactions);
        vm.transactions = categorized;
        vm.categorySummaries = analyticsEngine.aggregateByCategory(categorized);
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load analytics data';
        vm.loading = false;
      });
    }
    loadAnalytics();
    vm.onCategoryClick = function(categoryName) {
      $location.path('/analytics/' + encodeURIComponent(categoryName));
    };
    vm.backToDashboard = function() {
      $location.path('/analytics');
    };
    vm.applyFilter = function() {
      loadAnalytics();
    };
    vm.getFilteredTransactions = function() {
      if (!vm.selectedCategory) return vm.transactions;
      return vm.transactions.filter(function(t) {
        return t.category === vm.selectedCategory;
      });
    };
  }]);
})();