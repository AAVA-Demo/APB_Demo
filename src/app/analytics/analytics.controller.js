(function() {
  'use strict';
  angular.module('app.analytics')
    .controller('AnalyticsController', ['$scope', '$filter', 'TransactionDataFactory', 'AnalyticsService', 'CategoryService', function($scope, $filter, TransactionDataFactory, AnalyticsService, CategoryService) {
      const vm = this;
      vm.categoryData = [];
      vm.monthlyTrendData = [];
      vm.transactions = [];
      vm.filteredTransactions = [];
      vm.loading = true;
      vm.error = null;
      vm.selectedCategory = 'All';
      vm.categories = ['All'].concat(CategoryService.getCategories());
      vm.dateRange = {
        from: new Date(new Date().setMonth(new Date().getMonth() - 12)),
        to: new Date()
      };
      vm.loadAnalytics = function() {
        vm.loading = true;
        vm.error = null;
        const dateRange = {
          from: $filter('date')(vm.dateRange.from, 'yyyy-MM-dd'),
          to: $filter('date')(vm.dateRange.to, 'yyyy-MM-dd')
        };
        TransactionDataFactory.fetchTransactions(null, dateRange)
          .then(transactions => {
            vm.transactions = transactions;
            vm.filteredTransactions = transactions;
            const analyticsData = AnalyticsService.processTransactions(transactions);
            vm.categoryData = analyticsData.categoryData;
            vm.monthlyTrendData = analyticsData.monthlyTrendData;
            vm.loading = false;
            $scope.$apply();
          })
          .catch(error => {
            vm.error = 'Failed to load analytics data. Please try again.';
            vm.loading = false;
            console.error('Analytics load error:', error);
            $scope.$apply();
          });
      };
      vm.filterByCategory = function() {
        if (vm.selectedCategory === 'All') {
          vm.filteredTransactions = vm.transactions;
        } else {
          vm.filteredTransactions = vm.transactions.filter(t => t.category === vm.selectedCategory);
        }
      };
      vm.loadAnalytics();
    }]);
})();