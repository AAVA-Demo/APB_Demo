(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .controller('AnalyticsController', ['AnalyticsService', '$scope', function(AnalyticsService, $scope) {
      const vm = this;
      vm.spendingData = {};
      vm.loading = true;
      vm.error = null;
      
      vm.monthlyChartConfig = {};
      vm.cardWiseChartConfig = {};
      vm.categoryChartConfig = {};
      
      vm.init = function() {
        vm.loading = true;
        AnalyticsService.getMockData()
          .then(data => {
            vm.spendingData = data;
            vm.prepareChartConfigs();
            vm.loading = false;
          })
          .catch(error => {
            vm.error = 'Failed to load analytics data. Please try again.';
            vm.loading = false;
          });
      };
      
      vm.prepareChartConfigs = function() {
        vm.monthlyChartConfig = {
          type: 'line',
          data: {
            labels: vm.spendingData.monthlyTrends.map(item => item.month),
            datasets: [{
              label: 'Monthly Spending',
              data: vm.spendingData.monthlyTrends.map(item => item.totalSpend),
              borderColor: 'rgb(75, 192, 192)',
              backgroundColor: 'rgba(75, 192, 192, 0.2)',
              tension: 0.1
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
              yAxes: [{
                ticks: {
                  beginAtZero: true,
                  callback: function(value) {
                    return '$' + value.toLocaleString();
                  }
                }
              }]
            }
          }
        };
        
        vm.cardWiseChartConfig = {
          type: 'bar',
          data: {
            labels: vm.spendingData.cardWiseSpend.map(item => item.cardName),
            datasets: [{
              label: 'Card-wise Spending',
              data: vm.spendingData.cardWiseSpend.map(item => item.spendAmount),
              backgroundColor: [
                'rgba(255, 99, 132, 0.6)',
                'rgba(54, 162, 235, 0.6)',
                'rgba(255, 206, 86, 0.6)'
              ]
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
              yAxes: [{
                ticks: {
                  beginAtZero: true,
                  callback: function(value) {
                    return '$' + value.toLocaleString();
                  }
                }
              }]
            }
          }
        };
        
        vm.categoryChartConfig = {
          type: 'pie',
          data: {
            labels: vm.spendingData.categoryWiseSpend.map(item => item.category),
            datasets: [{
              data: vm.spendingData.categoryWiseSpend.map(item => item.amount),
              backgroundColor: [
                '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
                '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'
              ]
            }]
          },
          options: {
            responsive: true,
            maintainAspectRatio: true,
            legend: {
              position: 'right'
            }
          }
        };
      };
      
      vm.init();
    }]);
})();