(function() {
  'use strict';
  angular.module('analyticsModule')
    .directive('spendingChart', [function() {
      return {
        restrict: 'E',
        scope: {
          chartConfig: '='
        },
        template: '<canvas id="{{chartId}}" width="400" height="300"></canvas>',
        link: function(scope, element, attrs) {
          scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
          var chartInstance = null;
          scope.$watch('chartConfig', function(newConfig) {
            if (newConfig && newConfig.type) {
              var ctx = element.find('canvas')[0].getContext('2d');
              if (chartInstance) {
                chartInstance.destroy();
              }
              chartInstance = new Chart(ctx, {
                type: newConfig.type,
                data: newConfig.data,
                options: newConfig.options || {}
              });
            }
          }, true);
          scope.$on('$destroy', function() {
            if (chartInstance) {
              chartInstance.destroy();
            }
          });
        }
      };
    }]);
})();