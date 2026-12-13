(function() {
  'use strict';
  angular.module('creditCardApp').directive('chartDirective', function() {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartType: '@',
        chartLabels: '='
      },
      template: '<canvas id="{{chartId}}"></canvas>',
      link: function(scope, element, attrs) {
        scope.chartId = 'chart_' + Math.random().toString(36).substr(2, 9);
        var chart = null;
        scope.$watch('chartData', function(newData) {
          if (!newData) return;
          var ctx = document.getElementById(scope.chartId);
          if (!ctx) return;
          if (chart) chart.destroy();
          chart = new Chart(ctx, {
            type: scope.chartType || 'bar',
            data: {
              labels: scope.chartLabels || [],
              datasets: [{
                label: 'Amount ($)',
                data: newData,
                backgroundColor: 'rgba(54, 162, 235, 0.6)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              scales: {
                yAxes: [{ ticks: { beginAtZero: true } }]
              }
            }
          });
        }, true);
        scope.$on('$destroy', function() {
          if (chart) chart.destroy();
        });
      }
    };
  });
})();