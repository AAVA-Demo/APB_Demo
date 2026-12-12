(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .directive('chartDirective', ['$timeout', function($timeout) {
      return {
        restrict: 'E',
        scope: {
          data: '=',
          options: '=',
          type: '@',
          onClick: '&'
        },
        template: '<canvas></canvas>',
        link: function(scope, element, attrs) {
          let chart = null;
          const canvas = element.find('canvas')[0];
          const ctx = canvas.getContext('2d');
          function renderChart() {
            if (chart) {
              chart.destroy();
            }
            if (!scope.data) return;
            const chartOptions = scope.options || {};
            chartOptions.onClick = function(evt, item) {
              if (item && item.length > 0 && scope.onClick) {
                const index = item[0]._index;
                const label = scope.data.labels[index];
                scope.onClick({ category: label });
                scope.$apply();
              }
            };
            chart = new Chart(ctx, {
              type: scope.type || 'bar',
              data: scope.data,
              options: chartOptions
            });
          }
          scope.$watch('data', function(newVal) {
            if (newVal) {
              $timeout(renderChart, 100);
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