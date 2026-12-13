(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .controller('AnalyticsController', ['AnalyticsAPIService', 'TransactionDataService', 'CategoryService', '$scope', '$q', function(AnalyticsAPIService, TransactionDataService, CategoryService, $scope, $q) {
      const vm = this;
      vm.loading = true;
      vm.analyticsData = null;
      vm.transactions = [];
      vm.selectedCategory = null;
      vm.categories = CategoryService.getCategories();
      vm.init = function() {
        $q.all({
          categorySpending: AnalyticsAPIService.getCategorySpending(),
          monthlyTrends: AnalyticsAPIService.getMonthlyTrends()
        })
        .then(function(results) {
          vm.analyticsData = {
            categorySpending: results.categorySpending.map(function(cat) {
              return {
                categoryName: cat.categoryName,
                amount: cat.amount,
                percentage: cat.percentage,
                transactionCount: cat.transactionCount,
                color: CategoryService.getCategoryColor(cat.categoryName)
              };
            }),
            monthlyTrends: results.monthlyTrends
          };
          $scope.analyticsData = vm.analyticsData;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.loading = false;
          console.error('Failed to load analytics data', error);
        });
      };
      vm.filterByCategory = function(category) {
        vm.selectedCategory = category;
        TransactionDataService.getTransactions({ category: category })
          .then(function(transactions) {
            vm.transactions = transactions;
          })
          .catch(function(error) {
            console.error('Failed to load transactions', error);
          });
      };
      vm.clearFilter = function() {
        vm.selectedCategory = null;
        vm.transactions = [];
      };
      vm.init();
    }]);
})();