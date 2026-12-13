(function() {
  'use strict';
  angular.module('analyticsModule').controller('AnalyticsController', ['AnalyticsService', 'CategoryService', '$scope', function(AnalyticsService, CategoryService, $scope) {
    const vm = this;
    vm.transactions = [];
    vm.categorySpending = [];
    vm.chartData = {};
    vm.loading = true;
    vm.error = null;
    vm.filter = {
      userId: 'user123',
      startDate: new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0],
      endDate: new Date().toISOString().split('T')[0],
      categories: []
    };
    vm.categories = CategoryService.getCategories();
    vm.searchText = '';
    vm.applyFilter = () => {
      vm.loading = true;
      AnalyticsService.getSpendingAnalytics(vm.filter).then(result => {
        vm.transactions = result.transactions;
        vm.categorySpending = result.categorySpending;
        vm.chartData = result.chartData;
        vm.loading = false;
      }).catch(err => {
        vm.error = 'Failed to load analytics data';
        vm.loading = false;
      });
    };
    vm.applyFilter();
  }]);
})();