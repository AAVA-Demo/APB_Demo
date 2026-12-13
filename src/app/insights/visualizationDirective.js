(function() {
  'use strict';
  angular.module('insightsModule')
    .directive('visualizationDirective', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '=',
          labels: '=',
          type: '@',
          onClick: '&'
        },
        template: '<canvas class="chart"></canvas>',
        link: function(scope, element, attrs) {
          let chart;
          scope.$watchGroup(['data', 'labels'], function() {
            if (scope.data && scope.labels) {
              const ctx = element.find('canvas')[0].getContext('2d');
              if (chart) chart.destroy();
              chart = new Chart(ctx, {
                type: scope.type || 'bar',
                data: {
                  labels: scope.labels,
                  datasets: [{
                    data: scope.data,
                    backgroundColor: ['#3498db', '#e74c3c', '#f39c12', '#2ecc71', '#9b59b6', '#1abc9c', '#34495e', '#e67e22', '#95a5a6']
                  }]
                },
                options: {
                  responsive: true,
                  onClick: function(evt, items) {
                    if (items.length > 0 && scope.onClick) {
                      scope.onClick({ category: scope.labels[items[0]._index] });
                    }
                  }
                }
              });
            }
          });
        }
      };
    }]);
})();