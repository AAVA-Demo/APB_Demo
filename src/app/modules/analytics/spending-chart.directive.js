(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .directive('spendingChart', [function() {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '@'
        },
        template: '<canvas id="{{canvasId}}" width="400" height="200"></canvas>',
        link: function(scope, element, attrs) {
          scope.canvasId = 'chart-' + Math.random().toString(36).substr(2, 9);
          var chart = null;
          
          scope.$watch('chartData', function(newData) {
            if (newData && newData.labels && newData.data) {
              renderChart(newData);
            }
          }, true);
          
          function renderChart(data) {
            var canvas = element.find('canvas')[0];
            if (!canvas) return;
            
            var ctx = canvas.getContext('2d');
            if (chart) {
              chart.destroy();
            }
            
            var chartType = data.type || scope.chartType || 'bar';
            var config = {
              type: chartType,
              data: {
                labels: data.labels,
                datasets: [{
                  label: 'Amount ($)',
                  data: data.data,
                  backgroundColor: chartType === 'pie' ? [
                    'rgba(255, 99, 132, 0.6)',
                    'rgba(54, 162, 235, 0.6)',
                    'rgba(255, 206, 86, 0.6)',
                    'rgba(75, 192, 192, 0.6)',
                    'rgba(153, 102, 255, 0.6)',
                    'rgba(255, 159, 64, 0.6)',
                    'rgba(199, 199, 199, 0.6)',
                    'rgba(83, 102, 255, 0.6)',
                    'rgba(255, 99, 255, 0.6)'
                  ] : 'rgba(54, 162, 235, 0.6)',
                  borderColor: chartType === 'line' ? 'rgba(54, 162, 235, 1)' : undefined,
                  borderWidth: 1
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                legend: {
                  display: chartType === 'pie'
                },
                scales: chartType !== 'pie' ? {
                  yAxes: [{
                    ticks: {
                      beginAtZero: true
                    }
                  }]
                } : undefined
              }
            };
            
            chart = new Chart(ctx, config);
          }
          
          scope.$on('$destroy', function() {
            if (chart) {
              chart.destroy();
            }
          });
        }
      };
    }]);
})();