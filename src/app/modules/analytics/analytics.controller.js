(function() {
  'use strict';
  angular.module('analyticsModule')
    .controller('AnalyticsController', ['$scope', '$filter', 'analyticsService', function($scope, $filter, analyticsService) {
      var vm = this;
      vm.loading = true;
      vm.error = null;
      vm.categoryData = null;
      vm.trendData = null;
      vm.transactions = [];
      vm.filteredTransactions = [];
      vm.selectedCategory = 'All';
      vm.categories = ['All', 'Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      vm.init = function() {
        analyticsService.getSpendingAnalytics()
          .then(function(analyticsData) {
            vm.categoryData = analyticsData.categoryData;
            vm.trendData = analyticsData.trendData;
            vm.transactions = analyticsData.transactions;
            vm.filteredTransactions = analyticsData.transactions;
            $scope.categoryData = analyticsData.categoryData;
            $scope.trendData = analyticsData.trendData;
            $scope.transactions = analyticsData.transactions;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data. Please try again.';
            vm.loading = false;
            console.error('Analytics error:', error);
          });
      };
      vm.filterByCategory = function(category) {
        vm.selectedCategory = category;
        if (category === 'All') {
          vm.filteredTransactions = vm.transactions;
        } else {
          vm.filteredTransactions = $filter('filter')(vm.transactions, { category: category });
        }
      };
      vm.init();
    }]);
})();