(function() {
  'use strict';
  angular.module('analytics').directive('spendingChart', ['$window', function($window) {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartType: '@'
      },
      template: '<canvas id="{{canvasId}}" width="400" height="300"></canvas>',
      link: function(scope, element, attrs) {
        scope.canvasId = 'chart-' + Math.random().toString(36).substr(2, 9);
        var chart = null;
        var renderChart = function() {
          if (!scope.chartData || !scope.chartData.labels || !scope.chartData.data) return;
          var ctx = document.getElementById(scope.canvasId);
          if (!ctx) return;
          if (chart) {
            chart.destroy();
          }
          var chartType = scope.chartType || scope.chartData.type || 'bar';
          chart = new Chart(ctx, {
            type: chartType,
            data: {
              labels: scope.chartData.labels,
              datasets: [{
                label: 'Amount ($)',
                data: scope.chartData.data,
                backgroundColor: chartType === 'pie' ? [
                  'rgba(255, 99, 132, 0.8)',
                  'rgba(54, 162, 235, 0.8)',
                  'rgba(255, 206, 86, 0.8)',
                  'rgba(75, 192, 192, 0.8)',
                  'rgba(153, 102, 255, 0.8)',
                  'rgba(255, 159, 64, 0.8)',
                  'rgba(199, 199, 199, 0.8)',
                  'rgba(83, 102, 255, 0.8)',
                  'rgba(255, 99, 255, 0.8)'
                ] : 'rgba(54, 162, 235, 0.6)',
                borderColor: chartType === 'pie' ? 'rgba(255, 255, 255, 1)' : 'rgba(54, 162, 235, 1)',
                borderWidth: 1
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: true,
              plugins: {
                legend: { display: chartType === 'pie' },
                tooltip: { enabled: true }
              }
            }
          });
        };
        scope.$watch('chartData', function(newVal) {
          if (newVal) {
            setTimeout(renderChart, 100);
          }
        }, true);
        scope.$on('$destroy', function() {
          if (chart) {
            chart.destroy();
          }
        });
      }
    };
  }]);
  angular.module('analytics').directive('spendingChart').$inject = ['$window'];
})();