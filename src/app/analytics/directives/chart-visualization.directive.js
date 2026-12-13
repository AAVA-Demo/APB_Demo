(function() {
  'use strict';
  angular.module('app.analytics').directive('chartVisualization', ['$timeout', function($timeout) {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartType: '@'
      },
      template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
      link: function(scope, element) {
        scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
        var chart = null;
        scope.$watch('chartData', function(newData) {
          if (newData) {
            $timeout(function() {
              renderChart(newData);
            }, 100);
          }
        });
        function renderChart(data) {
          var canvas = document.getElementById(scope.chartId);
          if (!canvas) return;
          var ctx = canvas.getContext('2d');
          if (chart) {
            chart.destroy();
          }
          if (scope.chartType === 'line') {
            chart = new Chart(ctx, {
              type: 'line',
              data: {
                labels: data.labels,
                datasets: [{
                  label: 'Monthly Spend',
                  data: data.values,
                  borderColor: 'rgb(75, 192, 192)',
                  tension: 0.1
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false
              }
            });
          } else if (scope.chartType === 'pie') {
            chart = new Chart(ctx, {
              type: 'pie',
              data: {
                labels: data.labels,
                datasets: [{
                  data: data.values,
                  backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false
              }
            });
          }
        }
      }
    };
  }]);
})();