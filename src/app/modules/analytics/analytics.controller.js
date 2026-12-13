(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .controller('AnalyticsController', ['$scope', '$filter', 'TransactionDataService', 'AnalyticsEngineService', function($scope, $filter, TransactionDataService, AnalyticsEngineService) {
      var vm = this;
      vm.loading = true;
      vm.error = null;
      vm.transactions = [];
      vm.categoryData = [];
      vm.trendData = [];
      vm.selectedCategory = null;
      vm.dateFilter = {
        startDate: null,
        endDate: null
      };
      var init = function() {
        TransactionDataService.getTransactions().then(function(transactions) {
          vm.transactions = transactions;
          vm.categoryData = AnalyticsEngineService.analyzeCategorySpending(transactions);
          vm.trendData = AnalyticsEngineService.calculateMonthlyTrends(transactions);
          vm.loading = false;
          $scope.$apply();
          vm.renderCharts();
        }, function(error) {
          vm.error = 'Failed to load transaction data. Please try again.';
          vm.loading = false;
          $scope.$apply();
        });
      };
      vm.renderCharts = function() {
        vm.renderCategoryChart();
        vm.renderTrendChart();
      };
      vm.renderCategoryChart = function() {
        var ctx = document.getElementById('categoryChart');
        if (!ctx) return;
        var labels = vm.categoryData.map(function(c) { return c.category; });
        var data = vm.categoryData.map(function(c) { return c.totalAmount; });
        var colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
        new Chart(ctx, {
          type: 'pie',
          data: {
            labels: labels,
            datasets: [{
              data: data,
              backgroundColor: colors
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            legend: {
              position: 'bottom'
            },
            title: {
              display: true,
              text: 'Category-Wise Spending Distribution'
            }
          }
        });
      };
      vm.renderTrendChart = function() {
        var ctx = document.getElementById('trendChart');
        if (!ctx) return;
        var labels = vm.trendData.map(function(t) { return t.month; });
        var data = vm.trendData.map(function(t) { return t.totalSpend; });
        new Chart(ctx, {
          type: 'line',
          data: {
            labels: labels,
            datasets: [{
              label: 'Monthly Spending',
              data: data,
              borderColor: '#36A2EB',
              backgroundColor: 'rgba(54, 162, 235, 0.2)',
              fill: true
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
              yAxes: [{
                ticks: {
                  beginAtZero: true,
                  callback: function(value) {
                    return '$' + value.toLocaleString();
                  }
                }
              }]
            },
            title: {
              display: true,
              text: 'Monthly Spending Trends'
            }
          }
        });
      };
      vm.filterByCategory = function(category) {
        vm.selectedCategory = category;
      };
      init();
    }]);
})();