angular.module('analyticsModule').directive('monthlyTrendChart', ['ChartConfigFactory', function(ChartConfigFactory) {
  return {
    restrict: 'E',
    scope: {
      data: '=',
      onMonthSelect: '&'
    },
    template: '<canvas id="trendChart" width="400" height="400"></canvas>',
    link: function(scope, element) {
      var canvas = element.find('canvas')[0];
      var ctx = canvas.getContext('2d');
      var chart = null;
      scope.$watch('data', function(newData) {
        if (newData && newData.length > 0) {
          var labels = newData.map(function(item) { return item.month; });
          var values = newData.map(function(item) { return item.totalSpend; });
          var config = ChartConfigFactory.getLineChartConfig(labels, values);
          if (chart) {
            chart.destroy();
          }
          chart = new Chart(ctx, config);
          canvas.onclick = function(evt) {
            var activePoints = chart.getElementsAtEvent(evt);
            if (activePoints.length > 0) {
              var index = activePoints[0]._index;
              scope.$apply(function() {
                scope.onMonthSelect({month: newData[index]});
              });
            }
          };
        }
      });
      scope.$on('$destroy', function() {
        if (chart) {
          chart.destroy();
        }
      });
    }
  };
}]);