(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .directive('chartDirective', chartDirective);
  function chartDirective() {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartType: '@',
        chartLabels: '=',
        chartTitle: '@'
      },
      template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
      link: function(scope, element, attrs) {
        scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
        var chart = null;
        scope.$watch('chartData', function(newData) {
          if (newData && newData.length > 0) {
            renderChart();
          }
        }, true);
        function renderChart() {
          var ctx = document.getElementById(scope.chartId);
          if (!ctx) return;
          if (chart) {
            chart.destroy();
          }
          var labels = scope.chartLabels || scope.chartData.map(function(d) { return d.category || d.month; });
          var data = scope.chartData.map(function(d) { return d.totalSpend; });
          chart = new Chart(ctx, {
            type: scope.chartType || 'bar',
            data: {
              labels: labels,
              datasets: [{
                label: scope.chartTitle || 'Spending',
                data: data,
                backgroundColor: 'rgba(54, 162, 235, 0.6)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
              }]
            },
            options: {
              responsive: true,
              scales: {
                yAxes: [{
                  ticks: {
                    beginAtZero: true
                  }
                }]
              }
            }
          });
        }
        scope.$on('$destroy', function() {
          if (chart) {
            chart.destroy();
          }
        });
      }
    };
  }
})();