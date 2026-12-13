(function() {
  'use strict';
  angular.module('app.analytics')
    .directive('categoryChart', ['$timeout', function($timeout) {
      return {
        restrict: 'E',
        scope: {
          config: '='
        },
        template: '<canvas id="categoryChart" width="400" height="300"></canvas>',
        link: function(scope, element) {
          var chart = null;
          scope.$watch('config', function(newConfig) {
            if (newConfig) {
              $timeout(function() {
                var ctx = element.find('canvas')[0].getContext('2d');
                if (chart) chart.destroy();
                chart = new Chart(ctx, newConfig);
              }, 100);
            }
          });
          scope.$on('$destroy', function() {
            if (chart) chart.destroy();
          });
        }
      };
    }]);
})();