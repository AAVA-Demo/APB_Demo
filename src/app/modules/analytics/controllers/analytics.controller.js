(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('AnalyticsController', ['$scope', 'TransactionDataService', 'CategoryService', function($scope, TransactionDataService, CategoryService) {
      var vm = this;
      vm.transactions = [];
      vm.categoryData = [];
      vm.pieChartData = null;
      vm.lineChartData = null;
      vm.loading = true;
      vm.error = null;
      vm.dateRange = null;

      activate();

      function activate() {
        loadAnalytics();
      }

      function loadAnalytics() {
        vm.loading = true;
        vm.error = null;
        TransactionDataService.getCategorizedTransactions(vm.dateRange)
          .then(function(transactions) {
            vm.transactions = transactions;
            vm.categoryData = CategoryService.aggregateByCategory(transactions);
            preparePieChart();
            prepareLineChart();
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data';
            vm.loading = false;
          });
      }

      function preparePieChart() {
        var labels = [];
        var data = [];
        var backgroundColors = [
          '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0',
          '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'
        ];
        vm.categoryData.forEach(function(cat) {
          if (cat.amount > 0) {
            labels.push(cat.category);
            data.push(cat.amount);
          }
        });
        vm.pieChartData = {
          labels: labels,
          datasets: [{
            data: data,
            backgroundColor: backgroundColors.slice(0, labels.length)
          }]
        };
      }

      function prepareLineChart() {
        var monthlyMap = {};
        vm.transactions.forEach(function(txn) {
          var month = new Date(txn.date).toISOString().substr(0, 7);
          if (!monthlyMap[month]) {
            monthlyMap[month] = 0;
          }
          monthlyMap[month] += txn.amount || 0;
        });
        var months = Object.keys(monthlyMap).sort();
        var spendData = months.map(function(month) {
          return monthlyMap[month];
        });
        vm.lineChartData = {
          labels: months,
          datasets: [{
            label: 'Monthly Spend',
            data: spendData,
            borderColor: '#36A2EB',
            backgroundColor: 'rgba(54, 162, 235, 0.2)',
            fill: true
          }]
        };
      }
    }]);
})();