(function() {
  'use strict';
  angular.module('analytics.module').directive('spendingChart', SpendingChartDirective);
  SpendingChartDirective.$inject = ['$window'];
  function SpendingChartDirective($window) {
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
          if (newData) {
            renderChart(newData);
          }
        }, true);
        function renderChart(data) {
          var canvas = element.find('canvas')[0];
          if (!canvas) return;
          var ctx = canvas.getContext('2d');
          if (chart) chart.destroy();
          var chartType = scope.chartType || 'bar';
          var labels = data.map(function(item) { return item.category || item.month || item.cardName; });
          var values = data.map(function(item) { return item.totalSpend || 0; });
          chart = new Chart(ctx, {
            type: chartType,
            data: {
              labels: labels,
              datasets: [{
                label: 'Spending',
                data: values,
                backgroundColor: 'rgba(54, 162, 235, 0.6)',
                borderColor: 'rgba(54, 162, 235, 1)',
                borderWidth: 1
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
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
          if (chart) chart.destroy();
        });
      }
    };
  }
})();