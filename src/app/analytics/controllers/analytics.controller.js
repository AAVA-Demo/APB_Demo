(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .controller('AnalyticsController', ['$scope', 'TransactionDataService', 'CategoryAnalyticsService', 'AnalyticsFilterFactory', 'AuthService', function($scope, TransactionDataService, CategoryAnalyticsService, AnalyticsFilterFactory, AuthService) {
      var vm = this;
      vm.transactions = [];
      vm.categorySpending = [];
      vm.monthlyTrends = [];
      vm.selectedCategory = 'All';
      vm.trendChartData = {};
      vm.categoryChartData = {};
      vm.loading = true;
      vm.applyFilter = function(category) {
        vm.selectedCategory = category;
        var filtered = AnalyticsFilterFactory.filterByCategory(vm.transactions, category);
        vm.categorySpending = CategoryAnalyticsService.aggregateByCategory(filtered);
        vm.monthlyTrends = CategoryAnalyticsService.aggregateByMonth(filtered);
        updateCharts();
      };
      function updateCharts() {
        vm.trendChartData = {
          labels: vm.monthlyTrends.map(function(m) { return m.month; }),
          datasets: [{
            label: 'Monthly Spend',
            data: vm.monthlyTrends.map(function(m) { return m.totalSpend; }),
            borderColor: '#007bff',
            backgroundColor: 'rgba(0,123,255,0.1)',
            fill: true
          }]
        };
        vm.categoryChartData = {
          labels: vm.categorySpending.map(function(c) { return c.category; }),
          datasets: [{
            label: 'Spending by Category',
            data: vm.categorySpending.map(function(c) { return c.totalAmount; }),
            backgroundColor: ['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']
          }]
        };
      }
      function init() {
        var userId = AuthService.getUserId();
        TransactionDataService.getTransactions(userId, {}).then(function(transactions) {
          vm.transactions = transactions;
          vm.categorySpending = CategoryAnalyticsService.aggregateByCategory(transactions);
          vm.monthlyTrends = CategoryAnalyticsService.aggregateByMonth(transactions);
          updateCharts();
          vm.loading = false;
        });
      }
      init();
    }]);
})();