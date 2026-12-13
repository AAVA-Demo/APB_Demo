(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .controller('AnalyticsController', ['$scope', '$filter', 'TransactionDataService', function($scope, $filter, TransactionDataService) {
      var vm = this;
      vm.userId = 'user-123';
      vm.categoryData = null;
      vm.monthlyData = null;
      vm.loading = true;
      vm.error = null;
      vm.dateRange = {
        from: new Date(new Date().setMonth(new Date().getMonth() - 1)).toISOString().split('T')[0],
        to: new Date().toISOString().split('T')[0]
      };
      vm.categoryChartData = null;
      vm.monthlyChartData = null;
      vm.init = init;
      vm.loadCategorySpending = loadCategorySpending;
      vm.loadMonthlyTrends = loadMonthlyTrends;
      vm.updateDateRange = updateDateRange;
      vm.init();
      function init() {
        vm.loadCategorySpending();
        vm.loadMonthlyTrends();
      }
      function loadCategorySpending() {
        TransactionDataService.getCategorySpending(vm.userId, vm.dateRange)
          .then(function(data) {
            vm.categoryData = data;
            vm.categoryChartData = prepareCategoryChartData(data);
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load category spending data';
            vm.loading = false;
          });
      }
      function loadMonthlyTrends() {
        TransactionDataService.getMonthlyTrends(vm.userId, 6)
          .then(function(data) {
            vm.monthlyData = data;
            vm.monthlyChartData = prepareMonthlyChartData(data);
          })
          .catch(function(error) {
            vm.error = 'Failed to load monthly trends data';
          });
      }
      function prepareCategoryChartData(data) {
        var labels = data.map(function(item) { return item.category; });
        var values = data.map(function(item) { return item.totalSpend; });
        var colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
        return {
          labels: labels,
          datasets: [{
            data: values,
            backgroundColor: colors
          }]
        };
      }
      function prepareMonthlyChartData(data) {
        var labels = data.map(function(item) { return item.month; });
        var values = data.map(function(item) { return item.totalSpend; });
        return {
          labels: labels,
          datasets: [{
            label: 'Monthly Spend',
            data: values,
            borderColor: '#36A2EB',
            backgroundColor: 'rgba(54, 162, 235, 0.2)',
            fill: true
          }]
        };
      }
      function updateDateRange() {
        vm.loading = true;
        vm.loadCategorySpending();
      }
    }]);
})();