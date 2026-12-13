(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .directive('chartWidget', [function() {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '@',
          chartTitle: '@'
        },
        template: '<div class="chart-container"><h4>{{chartTitle}}</h4><canvas id="{{chartId}}" width="400" height="200"></canvas></div>',
        link: function(scope, element, attrs) {
          scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
          scope.$watch('chartData', function(newData) {
            if (newData && newData.length > 0) {
              renderChart(scope.chartId, newData, scope.chartType);
            }
          });
          function renderChart(chartId, data, type) {
            setTimeout(function() {
              var ctx = document.getElementById(chartId);
              if (!ctx) return;
              ctx = ctx.getContext('2d');
              if (type === 'line') {
                new Chart(ctx, {
                  type: 'line',
                  data: {
                    labels: data.map(function(d) { return d.month + ' ' + d.year; }),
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
                    maintainAspectRatio: false,
                    scales: {
                      yAxes: [{
                        ticks: {
                          beginAtZero: true,
                          callback: function(value) { return '$' + value.toFixed(0); }
                        }
                      }]
                    }
                  }
                });
              } else if (type === 'pie') {
                new Chart(ctx, {
                  type: 'pie',
                  data: {
                    labels: data.map(function(d) { return d.category; }),
                    datasets: [{
                      data: data.map(function(d) { return d.totalAmount; }),
                      backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
                    }]
                  },
                  options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    legend: {
                      position: 'right'
                    },
                    tooltips: {
                      callbacks: {
                        label: function(tooltipItem, data) {
                          var label = data.labels[tooltipItem.index] || '';
                          var value = data.datasets[0].data[tooltipItem.index];
                          return label + ': $' + value.toFixed(2);
                        }
                      }
                    }
                  }
                });
              }
            }, 100);
          }
        }
      };
    }]);
})();