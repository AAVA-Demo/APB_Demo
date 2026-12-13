(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('AnalyticsController', ['$scope', 'AnalyticsProcessingService', function($scope, AnalyticsProcessingService) {
      var vm = this;
      vm.categorySpending = [];
      vm.selectedCategory = null;
      vm.categoryTransactions = [];
      vm.loading = true;
      vm.error = null;
      vm.dateRange = {start: null, end: null};
      
      vm.init = function() {
        vm.loadAnalytics();
      };
      
      vm.loadAnalytics = function() {
        vm.loading = true;
        AnalyticsProcessingService.getCategorySpending(vm.dateRange)
          .then(function(data) {
            vm.categorySpending = data;
            vm.loading = false;
            vm.error = null;
          })
          .catch(function(err) {
            vm.error = 'Failed to load analytics';
            vm.loading = false;
          });
      };
      
      vm.onCategoryClick = function(category) {
        vm.selectedCategory = category;
        AnalyticsProcessingService.getTransactionsByCategory(category.category, vm.dateRange)
          .then(function(transactions) {
            vm.categoryTransactions = transactions;
          });
      };
      
      vm.clearCategorySelection = function() {
        vm.selectedCategory = null;
        vm.categoryTransactions = [];
      };
      
      vm.applyFilter = function() {
        vm.loadAnalytics();
      };
      
      vm.init();
    }]);
})();