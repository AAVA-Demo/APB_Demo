(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('ccChart', [function() {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '@'
        },
        template: '<canvas id="{{ chartId }}"></canvas>',
        link: function(scope, element, attrs) {
          scope.chartId = 'chart_' + Math.random().toString(36).substr(2, 9);
          let chartInstance = null;
          const renderChart = () => {
            if (chartInstance) {
              chartInstance.destroy();
            }
            const canvas = element.find('canvas')[0];
            if (!canvas || !scope.chartData || !scope.chartData.length) {
              return;
            }
            const ctx = canvas.getContext('2d');
            if (scope.chartType === 'pie') {
              const labels = scope.chartData.map(d => d.category);
              const data = scope.chartData.map(d => d.totalAmount);
              chartInstance = new Chart(ctx, {
                type: 'pie',
                data: {
                  labels: labels,
                  datasets: [{
                    data: data,
                    backgroundColor: [
                      '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
                      '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'
                    ]
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: true
                }
              });
            } else if (scope.chartType === 'line') {
              const labels = scope.chartData.map(d => d.month);
              const data = scope.chartData.map(d => d.totalSpend);
              chartInstance = new Chart(ctx, {
                type: 'line',
                data: {
                  labels: labels,
                  datasets: [{
                    label: 'Monthly Spend',
                    data: data,
                    borderColor: '#36A2EB',
                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
                    fill: true
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: true,
                  scales: {
                    yAxes: [{
                      ticks: {
                        beginAtZero: true
                      }
                    }]
                  }
                }
              });
            }
          };
          scope.$watch('chartData', renderChart, true);
          scope.$on('$destroy', () => {
            if (chartInstance) {
              chartInstance.destroy();
            }
          });
        }
      };
    }]);
})();