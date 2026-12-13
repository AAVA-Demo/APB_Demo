(function() {
  'use strict';
  angular.module('app.analytics')
    .directive('spendingChart', ['$timeout', function($timeout) {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '@'
        },
        template: '<canvas id="{{ chartId }}" width="400" height="200"></canvas>',
        link: function(scope, element, attrs) {
          scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
          let chartInstance = null;
          scope.$watch('chartData', function(newData) {
            if (newData && newData.length > 0) {
              $timeout(function() {
                renderChart(newData);
              });
            }
          }, true);
          function renderChart(data) {
            const canvas = document.getElementById(scope.chartId);
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            if (chartInstance) {
              chartInstance.destroy();
            }
            const chartType = scope.chartType || 'bar';
            const labels = data.map(function(item) {
              return item.category || item.month;
            });
            const values = data.map(function(item) {
              return item.totalAmount || item.totalSpend;
            });
            chartInstance = new Chart(ctx, {
              type: chartType,
              data: {
                labels: labels,
                datasets: [{
                  label: 'Spending',
                  data: values,
                  backgroundColor: 'rgba(54, 162, 235, 0.6)',
                  borderColor: 'rgba(54, 162, 235, 1)',
                  borderWidth: 1
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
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
          scope.$on('$destroy', function() {
            if (chartInstance) {
              chartInstance.destroy();
            }
          });
        }
      };
    }]);
})();