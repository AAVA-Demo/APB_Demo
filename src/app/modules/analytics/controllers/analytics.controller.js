(function() {
  'use strict';
  angular.module('app.analytics')
    .controller('AnalyticsController', ['$scope', 'TransactionService', 'AggregationFactory', 'CATEGORIES_CONSTANT', function($scope, TransactionService, AggregationFactory, CATEGORIES_CONSTANT) {
      const vm = this;
      vm.transactions = [];
      vm.categorySpending = [];
      vm.selectedCategory = 'All';
      vm.dateRange = {
        startDate: new Date(new Date().setMonth(new Date().getMonth() - 1)),
        endDate: new Date()
      };
      vm.isLoading = false;
      vm.errorMessage = '';
      vm.categories = ['All'].concat(CATEGORIES_CONSTANT);
      vm.loadAnalytics = function() {
        vm.isLoading = true;
        vm.errorMessage = '';
        TransactionService.getTransactions(null, vm.dateRange)
          .then(function(transactions) {
            vm.transactions = transactions;
            vm.categorySpending = AggregationFactory.computeCategorySpending(transactions);
            vm.isLoading = false;
            $scope.$apply();
          })
          .catch(function(error) {
            vm.errorMessage = 'Failed to load analytics data. Please try again.';
            vm.isLoading = false;
            console.error('Analytics load error:', error);
            $scope.$apply();
          });
      };
      vm.onCategoryChange = function() {
        $scope.$apply();
      };
      vm.loadAnalytics();
    }]);
})();