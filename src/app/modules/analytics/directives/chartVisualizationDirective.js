(function() {
  'use strict';
  angular.module('creditCardApp').directive('chartVisualization', ['$timeout', function($timeout) {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartType: '@',
        chartTitle: '@'
      },
      template: '<div class="chart-container"><canvas id="{{canvasId}}"></canvas></div>',
      link: function(scope, element, attrs) {
        scope.canvasId = 'chart_' + Math.random().toString(36).substr(2, 9);
        let chartInstance = null;
        const renderChart = function() {
          if (!scope.chartData || !scope.chartType) return;
          $timeout(function() {
            const canvas = document.getElementById(scope.canvasId);
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            if (chartInstance) {
              chartInstance.destroy();
            }
            if (scope.chartType === 'line') {
              chartInstance = new Chart(ctx, {
                type: 'line',
                data: {
                  labels: scope.chartData.labels,
                  datasets: [{
                    label: scope.chartTitle || 'Monthly Spend',
                    data: scope.chartData.values,
                    borderColor: '#36A2EB',
                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
                    fill: true
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: true,
                  scales: {
                    yAxes: [{ticks: {beginAtZero: true}}]
                  }
                }
              });
            } else if (scope.chartType === 'pie' || scope.chartType === 'doughnut') {
              chartInstance = new Chart(ctx, {
                type: scope.chartType,
                data: {
                  labels: scope.chartData.labels,
                  datasets: [{
                    data: scope.chartData.values,
                    backgroundColor: scope.chartData.colors
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: true
                }
              });
            } else if (scope.chartType === 'bar') {
              chartInstance = new Chart(ctx, {
                type: 'bar',
                data: {
                  labels: scope.chartData.labels,
                  datasets: [{
                    label: scope.chartTitle || 'Category Spend',
                    data: scope.chartData.values,
                    backgroundColor: scope.chartData.colors
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: true,
                  scales: {
                    yAxes: [{ticks: {beginAtZero: true}}]
                  }
                }
              });
            }
          }, 100);
        };
        scope.$watch('chartData', function(newVal) {
          if (newVal) {
            renderChart();
          }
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