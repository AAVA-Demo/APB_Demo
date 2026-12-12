(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .directive('chartDirective', [function() {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '@'
        },
        template: '<canvas id="{{ canvasId }}" width="400" height="200"></canvas>',
        link: function(scope, element, attrs) {
          scope.canvasId = 'chart-' + Math.random().toString(36).substr(2, 9);
          scope.$watch('chartData', function(newData) {
            if (newData && newData.length > 0) {
              renderChart(scope.canvasId, newData, scope.chartType);
            }
          });
          function renderChart(canvasId, data, type) {
            setTimeout(function() {
              var ctx = document.getElementById(canvasId);
              if (!ctx) return;
              ctx = ctx.getContext('2d');
              if (type === 'line') {
                new Chart(ctx, {
                  type: 'line',
                  data: {
                    labels: data.map(function(d) { return d.month; }),
                    datasets: [{
                      label: 'Monthly Spend',
                      data: data.map(function(d) { return d.totalSpend; }),
                      borderColor: 'rgb(75, 192, 192)',
                      backgroundColor: 'rgba(75, 192, 192, 0.2)',
                      tension: 0.1
                    }]
                  },
                  options: {
                    responsive: true,
                    scales: {
                      yAxes: [{ ticks: { beginAtZero: true } }]
                    }
                  }
                });
              } else if (type === 'pie' || type === 'bar') {
                new Chart(ctx, {
                  type: type === 'pie' ? 'pie' : 'bar',
                  data: {
                    labels: data.map(function(d) { return d.category; }),
                    datasets: [{
                      label: 'Category Spending',
                      data: data.map(function(d) { return d.totalSpend; }),
                      backgroundColor: [
                        'rgba(255, 99, 132, 0.6)',
                        'rgba(54, 162, 235, 0.6)',
                        'rgba(255, 206, 86, 0.6)',
                        'rgba(75, 192, 192, 0.6)',
                        'rgba(153, 102, 255, 0.6)',
                        'rgba(255, 159, 64, 0.6)',
                        'rgba(199, 199, 199, 0.6)',
                        'rgba(83, 102, 255, 0.6)',
                        'rgba(255, 99, 255, 0.6)'
                      ]
                    }]
                  },
                  options: {
                    responsive: true,
                    scales: type === 'bar' ? {
                      yAxes: [{ ticks: { beginAtZero: true } }]
                    } : {}
                  }
                });
              }
            }, 100);
          }
        }
      };
    }]);
})();