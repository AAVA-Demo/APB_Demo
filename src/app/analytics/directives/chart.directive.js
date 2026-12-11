(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .directive('chartDirective', ['$window', function($window) {
      return {
        restrict: 'A',
        scope: {
          chartConfig: '=',
          chartId: '@'
        },
        link: function(scope, element, attrs) {
          let chart = null;
          
          function renderChart() {
            if (chart) {
              chart.destroy();
            }
            
            if (scope.chartConfig && scope.chartConfig.type) {
              const ctx = element[0].getContext('2d');
              chart = new $window.Chart(ctx, {
                type: scope.chartConfig.type,
                data: scope.chartConfig.data,
                options: scope.chartConfig.options || {}
              });
            }
          }
          
          scope.$watch('chartConfig', function(newVal) {
            if (newVal) {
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
})();