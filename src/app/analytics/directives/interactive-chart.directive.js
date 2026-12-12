angular.module('analyticsModule').directive('interactiveChart', [function() {
  return {
    restrict: 'E',
    scope: {
      chartType: '@',
      chartData: '=',
      chartOptions: '=',
      onChartClick: '&'
    },
    template: '<canvas width="400" height="400"></canvas>',
    link: function(scope, element) {
      var canvas = element.find('canvas')[0];
      var ctx = canvas.getContext('2d');
      var chart = null;
      function renderChart() {
        if (chart) {
          chart.destroy();
        }
        var config = {
          type: scope.chartType || 'bar',
          data: scope.chartData,
          options: angular.extend({}, {responsive: true, maintainAspectRatio: false}, scope.chartOptions)
        };
        chart = new Chart(ctx, config);
        canvas.onclick = function(evt) {
          var activePoints = chart.getElementsAtEvent(evt);
          if (activePoints.length > 0) {
            scope.$apply(function() {
              scope.onChartClick({point: activePoints[0]});
            });
          }
        };
      }
      scope.$watch('chartData', function(newData) {
        if (newData) {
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
}]);