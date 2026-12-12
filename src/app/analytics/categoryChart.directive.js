(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .directive('categoryChart', ['ChartDataService', function(ChartDataService) {
      return {
        restrict: 'E',
        scope: {
          data: '=',
          onDrillDown: '&'
        },
        template: '<canvas id="categoryChartDirective" width="400" height="400"></canvas>',
        link: function(scope, element, attrs) {
          let chart = null;
          scope.$watch('data', function(newData) {
            if (!newData) return;
            const chartConfig = ChartDataService.prepareChartData(newData);
            if (!chartConfig) return;
            const ctx = element.find('canvas')[0];
            if (ctx && window.Chart) {
              if (chart) {
                chart.destroy();
              }
              chart = new Chart(ctx, {
                type: 'doughnut',
                data: chartConfig,
                options: {
                  responsive: true,
                  onClick: function(event, elements) {
                    if (elements.length > 0) {
                      const index = elements[0]._index;
                      const category = chartConfig.labels[index];
                      scope.onDrillDown({ category: category });
                      scope.$apply();
                    }
                  }
                }
              });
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
})();