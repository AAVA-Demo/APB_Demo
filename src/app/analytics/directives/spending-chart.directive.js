(function() {
  'use strict';
  angular.module('analytics.module')
    .directive('spendingChart', ['$timeout', spendingChart]);
  function spendingChart($timeout) {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartType: '@',
        onDrillDown: '&'
      },
      template: '<canvas id="{{canvasId}}" width="400" height="200"></canvas>',
      link: function(scope, element, attrs) {
        scope.canvasId = 'chart_' + Math.random().toString(36).substr(2, 9);
        let chart = null;
        const renderChart = function() {
          if (!scope.chartData || !scope.chartData.labels || !scope.chartData.data) return;
          $timeout(function() {
            const canvas = document.getElementById(scope.canvasId);
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            if (chart) {
              chart.destroy();
            }
            chart = new Chart(ctx, {
              type: scope.chartType || 'bar',
              data: {
                labels: scope.chartData.labels,
                datasets: [{
                  label: 'Amount (₹)',
                  data: scope.chartData.data,
                  backgroundColor: 'rgba(52, 152, 219, 0.6)',
                  borderColor: 'rgba(52, 152, 219, 1)',
                  borderWidth: 1
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                onClick: function(evt, item) {
                  if (item.length > 0) {
                    const index = item[0]._index;
                    const label = scope.chartData.labels[index];
                    scope.$apply(function() {
                      scope.onDrillDown({ category: label });
                    });
                  }
                },
                scales: {
                  yAxes: [{
                    ticks: {
                      beginAtZero: true
                    }
                  }]
                }
              }
            });
          }, 100);
        };
        scope.$watch('chartData', function(newVal, oldVal) {
          if (newVal) {
            renderChart();
          }
        }, true);
        scope.$on('$destroy', function() {
          if (chart) {
            chart.destroy();
          }
        });
      }
    };
  }
})();