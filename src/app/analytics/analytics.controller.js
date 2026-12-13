(function() {
  'use strict';
  angular.module('app.analytics').controller('AnalyticsController', ['$scope', 'TransactionService', 'DateFilterService', function($scope, TransactionService, DateFilterService) {
    const vm = this;
    vm.categoryData = [];
    vm.trendData = [];
    vm.loading = true;
    vm.error = null;
    vm.selectedMonth = DateFilterService.getCurrentMonth();
    vm.availableMonths = DateFilterService.getPreviousMonths(12);
    vm.formatMonth = DateFilterService.formatMonth;
    function loadAnalytics() {
      vm.loading = true;
      vm.error = null;
      TransactionService.getCategorySpending(vm.selectedMonth).then(function(data) {
        vm.categoryData = data.categories || [];
        vm.loading = false;
      }, function(error) {
        vm.error = 'Failed to load category data. Please try again later.';
        vm.loading = false;
      });
      TransactionService.getMonthlyTrends().then(function(data) {
        vm.trendData = data.trends || [];
      }, function(error) {
        console.error('Failed to load trend data', error);
      });
    }
    vm.onMonthChange = function() {
      loadAnalytics();
    };
    loadAnalytics();
  }]);
})();