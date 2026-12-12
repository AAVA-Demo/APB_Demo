(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .controller('AnalyticsController', ['$scope', 'AuthService', 'TransactionDataService', 'CategoryService', function($scope, AuthService, TransactionDataService, CategoryService) {
      var vm = this;
      vm.transactions = [];
      vm.categoryData = [];
      vm.monthlyTrend = [];
      vm.loading = true;
      vm.dateRange = {
        startDate: new Date(new Date().setMonth(new Date().getMonth() - 12)),
        endDate: new Date()
      };
      vm.selectedCategory = 'All';
      vm.categoryChartData = null;
      vm.trendChartData = null;
      vm.loadAnalytics = function() {
        vm.loading = true;
        AuthService.getCurrentUser().then(function(user) {
          return TransactionDataService.getTransactions(user.userId, vm.dateRange);
        }).then(function(transactions) {
          vm.transactions = transactions;
          vm.categoryData = CategoryService.aggregateByCategory(transactions);
          vm.monthlyTrend = CategoryService.getMonthlyTrend(transactions);
          vm.prepareCategoryChart();
          vm.prepareTrendChart();
          vm.loading = false;
          $scope.$apply();
        }).catch(function(error) {
          vm.loading = false;
          console.error('Error loading analytics:', error);
          $scope.$apply();
        });
      };
      vm.prepareCategoryChart = function() {
        var labels = vm.categoryData.map(function(c) { return c.category; });
        var data = vm.categoryData.map(function(c) { return c.totalSpend; });
        vm.categoryChartData = {
          labels: labels,
          datasets: [{
            label: 'Spending by Category',
            data: data,
            backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
          }]
        };
      };
      vm.prepareTrendChart = function() {
        var labels = vm.monthlyTrend.map(function(m) { return m.month; });
        var data = vm.monthlyTrend.map(function(m) { return m.totalSpend; });
        vm.trendChartData = {
          labels: labels,
          datasets: [{
            label: 'Monthly Spend Trend',
            data: data,
            borderColor: '#36A2EB',
            backgroundColor: 'rgba(54, 162, 235, 0.2)',
            fill: true
          }]
        };
      };
      vm.applyFilter = function() {
        var filtered = vm.transactions;
        if (vm.selectedCategory !== 'All') {
          filtered = vm.transactions.filter(function(txn) { return txn.category === vm.selectedCategory; });
        }
        vm.categoryData = CategoryService.aggregateByCategory(filtered);
        vm.prepareCategoryChart();
      };
      vm.loadAnalytics();
    }]);
})();