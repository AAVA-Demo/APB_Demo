(function() {
  'use strict';
  angular.module('app.analytics').directive('categoryChart', function() {
    return {
      restrict: 'E',
      scope: {
        data: '=',
        onSelect: '&'
      },
      template: '<canvas id="categoryChart" class="chart chart-pie" chart-data="chartData" chart-labels="chartLabels" chart-options="chartOptions" chart-click="handleClick"></canvas>',
      link: function(scope, element, attrs) {
        scope.$watch('data', function(newData) {
          if (newData && newData.length > 0) {
            scope.chartLabels = newData.map(function(d) { return d.category; });
            scope.chartData = newData.map(function(d) { return d.totalAmount; });
            scope.chartOptions = {
              responsive: true,
              maintainAspectRatio: true,
              legend: {display: true, position: 'right'},
              tooltips: {
                callbacks: {
                  label: function(tooltipItem, data) {
                    var label = data.labels[tooltipItem.index];
                    var value = data.datasets[0].data[tooltipItem.index];
                    return label + ': $' + value.toFixed(2);
                  }
                }
              }
            };
          }
        });
        scope.handleClick = function(points, evt) {
          if (points.length > 0) {
            var index = points[0]._index;
            var category = scope.chartLabels[index];
            scope.onSelect({category: category});
          }
        };
      }
    };
  });
})();