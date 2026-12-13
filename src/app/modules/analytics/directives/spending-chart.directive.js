(function() {
  'use strict';
  angular.module('creditCardApp.analytics').directive('spendingChart', [function() {
    return {
      restrict: 'E',
      scope: {
        data: '=',
        onDrillDown: '&'
      },
      template: '<div><canvas id="spendingChart" class="chart chart-pie" chart-data="chartData" chart-labels="chartLabels" chart-options="chartOptions" chart-click="handleClick"></canvas></div>',
      link: function(scope) {
        scope.$watch('data', function(newData) {
          if (newData && newData.length > 0) {
            scope.chartLabels = newData.map(function(d) { return d.category; });
            scope.chartData = newData.map(function(d) { return d.totalAmount; });
          }
        });
        scope.chartOptions = {
          responsive: true,
          maintainAspectRatio: true,
          legend: {display: true, position: 'right'}
        };
        scope.handleClick = function(points, evt) {
          if (points.length > 0) {
            var idx = points[0]._index;
            var category = scope.chartLabels[idx];
            scope.onDrillDown({category: category});
          }
        };
      }
    };
  }]);
})();