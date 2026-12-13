(function() {
  'use strict';
  angular.module('creditCardApp.analytics').directive('chartCanvas', [function() {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartType: '@',
        chartTitle: '@'
      },
      template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
      link: function(scope, element, attrs) {
        scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
        let chartInstance = null;
        scope.$watch('chartData', function(newData) {
          if (!newData || newData.length === 0) return;
          const canvas = element.find('canvas')[0];
          const ctx = canvas.getContext('2d');
          if (chartInstance) {
            chartInstance.destroy();
          }
          let chartConfig = {};
          if (scope.chartType === 'category') {
            chartConfig = {
              type: 'pie',
              data: {
                labels: newData.map(function(d) { return d.category; }),
                datasets: [{
                  data: newData.map(function(d) { return d.totalSpend; }),
                  backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
                }]
              },
              options: {
                responsive: true,
                title: { display: true, text: scope.chartTitle || 'Category-wise Spending' }
              }
            };
          } else if (scope.chartType === 'trend') {
            chartConfig = {
              type: 'line',
              data: {
                labels: newData.map(function(d) { return d.month; }),
                datasets: [{
                  label: 'Monthly Spend',
                  data: newData.map(function(d) { return d.totalSpend; }),
                  borderColor: '#36A2EB',
                  fill: false
                }]
              },
              options: {
                responsive: true,
                title: { display: true, text: scope.chartTitle || 'Monthly Spend Trends' },
                scales: {
                  yAxes: [{ ticks: { beginAtZero: true } }]
                }
              }
            };
          }
          chartInstance = new Chart(ctx, chartConfig);
        }, true);
        scope.$on('$destroy', function() {
          if (chartInstance) {
            chartInstance.destroy();
          }
        });
      }
    };
  }]);
})();