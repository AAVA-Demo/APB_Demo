(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('spendingChart', [spendingChart]);
  function spendingChart() {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartType: '@'
      },
      template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
      link: function(scope, element, attrs) {
        scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
        var chart = null;
        scope.$watch('chartData', function(newData) {
          if (!newData) return;
          var canvas = element.find('canvas')[0];
          var ctx = canvas.getContext('2d');
          if (chart) chart.destroy();
          if (scope.chartType === 'line') {
            chart = new Chart(ctx, {
              type: 'line',
              data: {
                labels: newData.map(function(d) { return d.month; }),
                datasets: [{
                  label: 'Monthly Spend',
                  data: newData.map(function(d) { return d.totalSpend; }),
                  borderColor: '#3498db',
                  backgroundColor: 'rgba(52, 152, 219, 0.1)',
                  fill: true
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {duration: 300}
              }
            });
          } else if (scope.chartType === 'pie') {
            chart = new Chart(ctx, {
              type: 'pie',
              data: {
                labels: newData.map(function(d) { return d.category; }),
                datasets: [{
                  data: newData.map(function(d) { return d.amount; }),
                  backgroundColor: ['#3498db', '#2ecc71', '#f39c12', '#e74c3c', '#9b59b6', '#1abc9c', '#34495e', '#e67e22', '#95a5a6']
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                animation: {duration: 300}
              }
            });
          }
        }, true);
        scope.$on('$destroy', function() {
          if (chart) chart.destroy();
        });
      }
    };
  }
})();