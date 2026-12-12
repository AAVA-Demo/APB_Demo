angular.module('analyticsModule').directive('categorySpendChart', ['ChartConfigFactory', function(ChartConfigFactory) {
  return {
    restrict: 'E',
    scope: {
      data: '=',
      onCategorySelect: '&'
    },
    template: '<canvas id="categoryChart" width="400" height="400"></canvas>',
    link: function(scope, element) {
      var canvas = element.find('canvas')[0];
      var ctx = canvas.getContext('2d');
      var chart = null;
      scope.$watch('data', function(newData) {
        if (newData && newData.length > 0) {
          var labels = newData.map(function(item) { return item.category; });
          var values = newData.map(function(item) { return item.totalAmount; });
          var config = ChartConfigFactory.getPieChartConfig(labels, values);
          if (chart) {
            chart.destroy();
          }
          chart = new Chart(ctx, config);
          canvas.onclick = function(evt) {
            var activePoints = chart.getElementsAtEvent(evt);
            if (activePoints.length > 0) {
              var index = activePoints[0]._index;
              scope.$apply(function() {
                scope.onCategorySelect({category: newData[index]});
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