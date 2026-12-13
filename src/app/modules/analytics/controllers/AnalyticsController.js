(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .controller('AnalyticsController', ['$scope', 'TransactionDataService', 'CategoryAggregatorFactory', 'NotificationService', function($scope, TransactionDataService, CategoryAggregatorFactory, NotificationService) {
      var vm = this;
      vm.categoryData = [];
      vm.chartData = null;
      vm.loading = true;
      vm.selectedCategory = null;
      vm.init = function() {
        TransactionDataService.getTransactions()
          .then(function(transactions) {
            vm.categoryData = CategoryAggregatorFactory.aggregateByCategory(transactions);
            vm.prepareChartData();
            vm.loading = false;
          })
          .catch(function(error) {
            NotificationService.error('Failed to load transaction data');
            vm.loading = false;
          });
      };
      vm.prepareChartData = function() {
        var labels = [];
        var data = [];
        var colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
        vm.categoryData.forEach(function(cat) {
          if (cat.totalAmount > 0) {
            labels.push(cat.category);
            data.push(cat.totalAmount);
          }
        });
        vm.chartData = {
          labels: labels,
          datasets: [{
            data: data,
            backgroundColor: colors.slice(0, labels.length)
          }]
        };
      };
      vm.selectCategory = function(category) {
        vm.selectedCategory = category;
      };
      vm.init();
    }]);
})();