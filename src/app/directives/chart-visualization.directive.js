(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('chartVisualization', chartVisualization);
  chartVisualization.$inject = ['$timeout'];
  function chartVisualization($timeout) {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartType: '@',
        chartLabel: '@'
      },
      template: '<canvas id="{{canvasId}}" width="400" height="200"></canvas>',
      link: function(scope, element, attrs) {
        scope.canvasId = 'chart_' + Math.random().toString(36).substr(2, 9);
        var chart = null;
        function renderChart() {
          if (chart) {
            chart.destroy();
          }
          $timeout(function() {
            var canvas = document.getElementById(scope.canvasId);
            if (!canvas) return;
            var ctx = canvas.getContext('2d');
            var labels = [];
            var data = [];
            if (scope.chartType === 'line') {
              labels = scope.chartData.map(function(d) { return d.month; });
              data = scope.chartData.map(function(d) { return d.totalSpend; });
            } else if (scope.chartType === 'pie') {
              labels = scope.chartData.map(function(d) { return d.category; });
              data = scope.chartData.map(function(d) { return d.totalSpend; });
            }
            chart = new Chart(ctx, {
              type: scope.chartType === 'line' ? 'line' : 'pie',
              data: {
                labels: labels,
                datasets: [{
                  label: scope.chartLabel,
                  data: data,
                  backgroundColor: scope.chartType === 'pie' ? [
                    '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
                    '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'
                  ] : 'rgba(54, 162, 235, 0.2)',
                  borderColor: scope.chartType === 'pie' ? '#fff' : 'rgba(54, 162, 235, 1)',
                  borderWidth: 1
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: true
              }
            });
          }, 100);
        }
        scope.$watch('chartData', function(newVal) {
          if (newVal && newVal.length > 0) {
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
  }
})();