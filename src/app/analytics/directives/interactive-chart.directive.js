(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .directive('interactiveChart', [function() {
      return {
        restrict: 'E',
        scope: {
          chartType: '@',
          data: '=',
          onInteract: '&'
        },
        template: '<div class="interactive-chart-container"></div>',
        link: function(scope, element, attrs) {
        }
      };
    }]);
})();