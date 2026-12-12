(function() {
  'use strict';
  angular.module('spendingAnalyticsModule')
    .directive('spendingChart', ['AnalyticsEngineService', function(AnalyticsEngineService) {
      return {
        restrict: 'E',
        scope: {
          data: '=',
          labels: '=',
          colors: '=',
          onClick: '&'
        },
        template: '<canvas id="spending-pie" class="chart chart-pie" chart-data="data" chart-labels="labels" chart-colors="colors" chart-click="chartClick"></canvas>',
        link: function(scope, element, attrs) {
          scope.chartClick = function(points, evt) {
            if (points.length > 0) {
              var index = points[0]._index;
              var category = scope.labels[index];
              scope.onClick({category: category});
            }
          };
        }
      };
    }]);
})();