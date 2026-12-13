(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('AnalyticsController', ['AnalyticsService', '$scope', function(AnalyticsService, $scope) {
      const vm = this;
      vm.categorySpending = [];
      vm.loading = true;
      vm.selectedCategory = null;
      vm.categoryTransactions = [];
      vm.onCategoryClick = function(category) {
        vm.selectedCategory = category;
        AnalyticsService.getTransactionsByCategory(category).then(function(transactions) {
          vm.categoryTransactions = transactions;
        });
      };
      AnalyticsService.getCategorySpending().then(function(data) {
        vm.categorySpending = data;
        vm.loading = false;
      });
    }]);
})();