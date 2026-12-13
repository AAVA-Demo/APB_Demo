(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .directive('spendingChart', spendingChart);
  spendingChart.$inject = ['$window'];
  function spendingChart($window) {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartType: '@'
      },
      template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
      link: function(scope, element) {
        scope.chartId = 'chart_' + Math.random().toString(36).substr(2, 9);
        var chart = null;
        scope.$watch('chartData', function(newData) {
          if (newData) {
            renderChart(newData);
          }
        });
        function renderChart(data) {
          var canvas = element.find('canvas')[0];
          var ctx = canvas.getContext('2d');
          if (chart) {
            chart.destroy();
          }
          var chartConfig = {
            type: data.type || scope.chartType || 'line',
            data: {
              labels: data.labels,
              datasets: [{
                label: 'Spending',
                data: data.data,
                backgroundColor: data.type === 'pie' ? [
                  '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
                  '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'
                ] : 'rgba(54, 162, 235, 0.2)',
                borderColor: data.type === 'pie' ? '#fff' : 'rgba(54, 162, 235, 1)',
                borderWidth: 1
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: false,
              scales: data.type !== 'pie' ? {
                yAxes: [{
                  ticks: {
                    beginAtZero: true
                  }
                }]
              } : {}
            }
          };
          chart = new Chart(ctx, chartConfig);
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