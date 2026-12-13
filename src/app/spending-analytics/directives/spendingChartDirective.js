(function() {
  'use strict';
  angular.module('spendingAnalyticsModule')
    .directive('spendingChart', ['$timeout', function($timeout) {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '@'
        },
        template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
        link: function(scope, element, attrs) {
          scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
          var chart = null;

          function renderChart() {
            if (!scope.chartData || !window.Chart) return;
            
            $timeout(function() {
              var ctx = document.getElementById(scope.chartId);
              if (!ctx) return;
              
              if (chart) {
                chart.destroy();
              }

              if (scope.chartType === 'category') {
                var labels = scope.chartData.map(function(d) { return d.category; });
                var data = scope.chartData.map(function(d) { return d.amount; });
                var colors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
                chart = new Chart(ctx, {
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
                    plugins: {
                      legend: {position: 'bottom'},
                      title: {display: true, text: 'Category-wise Spending'}
                    }
                  }
                });
              } else if (scope.chartType === 'trend') {
                var labels = scope.chartData.map(function(d) { return d.month; });
                var data = scope.chartData.map(function(d) { return d.totalSpend; });
                chart = new Chart(ctx, {
                  type: 'line',
                  data: {
                    labels: labels,
                    datasets: [{
                      label: 'Monthly Spend',
                      data: data,
                      borderColor: '#36A2EB',
                      backgroundColor: 'rgba(54, 162, 235, 0.2)',
                      tension: 0.4
                    }]
                  },
                  options: {
                    responsive: true,
                    plugins: {
                      legend: {display: false},
                      title: {display: true, text: 'Monthly Spend Trend'}
                    },
                    scales: {
                      y: {beginAtZero: true}
                    }
                  }
                });
              } else if (scope.chartType === 'cardwise') {
                var labels = scope.chartData.map(function(d) { return d.cardName; });
                var data = scope.chartData.map(function(d) { return d.totalSpend; });
                chart = new Chart(ctx, {
                  type: 'bar',
                  data: {
                    labels: labels,
                    datasets: [{
                      label: 'Card-wise Spend',
                      data: data,
                      backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56']
                    }]
                  },
                  options: {
                    responsive: true,
                    plugins: {
                      legend: {display: false},
                      title: {display: true, text: 'Card-wise Spending'}
                    },
                    scales: {
                      y: {beginAtZero: true}
                    }
                  }
                });
              }
            }, 100);
          }

          scope.$watch('chartData', function(newVal) {
            if (newVal) {
              renderChart();
            }
          });

          scope.$on('$destroy', function() {
            if (chart) {
              chart.destroy();
            }
          });
        }
      };
    }]);
})();