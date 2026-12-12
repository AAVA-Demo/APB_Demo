(function() {
  'use strict';
  angular.module('analyticsModule').controller('CategorySpendingController', ['$scope', 'AnalyticsService', 'CategorizationFactory', function($scope, AnalyticsService, CategorizationFactory) {
    var vm = this;
    vm.categoryData = [];
    vm.loading = true;
    vm.dateRange = { from: null, to: null };
    vm.chartData = null;
    function loadCategorySpending() {
      AnalyticsService.getCategorySpending(vm.dateRange).then(function(data) {
        vm.categoryData = data;
        vm.loading = false;
        vm.prepareChartData();
      });
    }
    vm.prepareChartData = function() {
      var labels = vm.categoryData.map(function(c) { return c.category; });
      var values = vm.categoryData.map(function(c) { return c.totalAmount; });
      vm.chartData = {
        labels: labels,
        datasets: [{
          data: values,
          backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
        }]
      };
    };
    vm.applyFilter = function() {
      vm.loading = true;
      loadCategorySpending();
    };
    loadCategorySpending();
  }]);
})();