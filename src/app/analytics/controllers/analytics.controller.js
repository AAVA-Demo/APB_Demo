(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .controller('AnalyticsController', ['TransactionService', '$scope', function(TransactionService, $scope) {
      var vm = this;
      vm.loading = true;
      vm.error = null;
      vm.chartData = null;
      vm.categoryData = [];
      vm.selectedCategory = null;
      
      var endDate = new Date();
      var startDate = new Date();
      startDate.setMonth(startDate.getMonth() - 12);
      
      TransactionService.getCategorySpending(startDate, endDate)
        .then(function(data) {
          vm.categoryData = data;
          vm.chartData = {
            labels: data.map(function(item) { return item.category; }),
            values: data.map(function(item) { return item.totalSpend; })
          };
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load analytics data. Please try again.';
          vm.loading = false;
        });
      
      TransactionService.getMonthlyTrends(startDate, endDate)
        .then(function(trends) {
          vm.monthlyTrends = trends;
        });
      
      vm.filterByCategory = function(category) {
        vm.selectedCategory = category;
      };
    }]);
})();