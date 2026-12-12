(function() {
  'use strict';
  angular.module('creditCardApp').directive('spendingChart', [function() {
    return {
      restrict: 'E',
      scope: {
        data: '=',
        type: '@',
        title: '@'
      },
      template: '<div class="chart-container"><h4>{{title}}</h4><canvas id="{{chartId}}"></canvas></div>',
      link: function(scope, element, attrs) {
        scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
        var chart = null;
        scope.$watch('data', function(newData) {
          if (newData) {
            renderChart(newData);
          }
        }, true);
        function renderChart(data) {
          var canvas = element.find('canvas')[0];
          if (!canvas) return;
          var ctx = canvas.getContext('2d');
          if (chart) chart.destroy();
          var chartConfig = {
            type: scope.type || 'bar',
            data: data,
            options: {
              responsive: true,
              maintainAspectRatio: true,
              animation: {duration: 800, easing: 'easeInOutQuart'},
              scales: scope.type === 'pie' || scope.type === 'doughnut' ? {} : {
                yAxes: [{ticks: {beginAtZero: true}}]
              }
            }
          };
          chart = new Chart(ctx, chartConfig);
        }
        scope.$on('$destroy', function() {
          if (chart) chart.destroy();
        });
      }
    };
  }]);
})();