(function() {
  'use strict';
  angular.module('analyticsModule')
    .controller('AnalyticsController', ['AnalyticsService', 'CategoryService', '$scope', function(AnalyticsService, CategoryService, $scope) {
      var vm = this;
      vm.chartData = null;
      vm.loading = true;
      vm.error = null;
      vm.selectedCategory = null;
      vm.transactions = [];
      vm.months = 12;
      vm.loadAnalytics = function() {
        vm.loading = true;
        vm.error = null;
        AnalyticsService.loadAnalytics(vm.months)
          .then(function(data) {
            vm.chartData = data;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics. Using mock data.';
            vm.loading = false;
            vm.chartData = {
              categoryChart: {
                labels: ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'],
                data: [4500, 2800, 6200, 3500, 2100, 1800, 1200, 900, 1500],
                colors: [
                  CategoryService.getCategoryColor('Food & Dining'),
                  CategoryService.getCategoryColor('Fuel'),
                  CategoryService.getCategoryColor('Shopping'),
                  CategoryService.getCategoryColor('Travel'),
                  CategoryService.getCategoryColor('Entertainment'),
                  CategoryService.getCategoryColor('Utilities'),
                  CategoryService.getCategoryColor('Healthcare'),
                  CategoryService.getCategoryColor('Education'),
                  CategoryService.getCategoryColor('Miscellaneous')
                ]
              },
              monthlyTrend: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                data: [18500, 22000, 19500, 24500, 21000, 23500, 25000, 22500, 24000, 26000, 23000, 24500]
              },
              categorySpending: [
                { category: 'Food & Dining', totalAmount: 4500, transactionCount: 45, percentage: 18.4 },
                { category: 'Fuel', totalAmount: 2800, transactionCount: 28, percentage: 11.4 },
                { category: 'Shopping', totalAmount: 6200, transactionCount: 15, percentage: 25.3 },
                { category: 'Travel', totalAmount: 3500, transactionCount: 8, percentage: 14.3 },
                { category: 'Entertainment', totalAmount: 2100, transactionCount: 12, percentage: 8.6 },
                { category: 'Utilities', totalAmount: 1800, transactionCount: 6, percentage: 7.3 },
                { category: 'Healthcare', totalAmount: 1200, transactionCount: 4, percentage: 4.9 },
                { category: 'Education', totalAmount: 900, transactionCount: 3, percentage: 3.7 },
                { category: 'Miscellaneous', totalAmount: 1500, transactionCount: 10, percentage: 6.1 }
              ]
            };
          });
      };
      vm.onCategoryClick = function(points, evt) {
        if (points && points.length > 0) {
          var index = points[0]._index;
          var category = vm.chartData.categoryChart.labels[index];
          vm.drillDown(category);
        }
      };
      vm.drillDown = function(category) {
        vm.selectedCategory = category;
        AnalyticsService.getTransactionsByCategory(category)
          .then(function(transactions) {
            vm.transactions = transactions;
          })
          .catch(function(error) {
            vm.transactions = [
              { transactionId: 'TXN001', cardId: 'CARD001', amount: 450, category: category, merchantName: 'Sample Merchant 1', transactionDate: new Date(), description: 'Sample transaction' },
              { transactionId: 'TXN002', cardId: 'CARD001', amount: 320, category: category, merchantName: 'Sample Merchant 2', transactionDate: new Date(), description: 'Sample transaction' }
            ];
          });
      };
      vm.clearDrillDown = function() {
        vm.selectedCategory = null;
        vm.transactions = [];
      };
      vm.pieOptions = {
        onClick: vm.onCategoryClick,
        responsive: true,
        maintainAspectRatio: true,
        legend: {
          display: true,
          position: 'right'
        }
      };
      vm.lineOptions = {
        responsive: true,
        maintainAspectRatio: true,
        scales: {
          yAxes: [{
            ticks: {
              beginAtZero: true
            }
          }]
        }
      };
      vm.loadAnalytics();
    }]);
})();