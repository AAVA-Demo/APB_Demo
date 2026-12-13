(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('kpiCard', ['$filter', function($filter) {
      return {
        restrict: 'E',
        scope: {
          title: '=',
          value: '=',
          format: '=',
          icon: '='
        },
        template: '<div class="panel panel-primary kpi-card">' +
                  '  <div class="panel-heading">' +
                  '    <span class="glyphicon" ng-class="icon"></span> {{title}}' +
                  '  </div>' +
                  '  <div class="panel-body">' +
                  '    <h3 class="kpi-value">{{displayValue}}</h3>' +
                  '  </div>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.$watch('value', function(newVal) {
            if (scope.format === 'currency') {
              scope.displayValue = $filter('currency')(newVal, '$');
            } else if (scope.format === 'number') {
              scope.displayValue = $filter('number')(newVal);
            } else {
              scope.displayValue = newVal;
            }
          });
        }
      };
    }]);
})();