(function() {
  'use strict';
  angular.module('analyticsModule')
    .controller('analyticsController', ['analyticsService', 'dataAggregationService', '$scope', function(analyticsService, dataAggregationService, $scope) {
      var vm = this;
      vm.monthlyTrends = [];
      vm.categoryData = [];
      vm.loading = true;
      vm.error = null;
      vm.selectedCategory = null;
      vm.init = function() {
        analyticsService.getMonthlyTrends().then(function(trends) {
          vm.monthlyTrends = trends;
          return analyticsService.getCategoryBreakdown();
        }).then(function(breakdown) {
          vm.categoryData = breakdown;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load analytics data';
          vm.loading = false;
        });
      };
      vm.applyFilter = function(category) {
        vm.selectedCategory = category;
        analyticsService.getTransactions().then(function(transactions) {
          var filtered = dataAggregationService.filterByCategory(transactions, category);
          vm.monthlyTrends = dataAggregationService.calculateTrends(filtered);
        });
      };
      vm.clearFilter = function() {
        vm.selectedCategory = null;
        vm.init();
      };
      vm.init();
    }]);
})();