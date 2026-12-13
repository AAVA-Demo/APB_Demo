(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .directive('kpiCard', ['$filter', function($filter) {
      return {
        restrict: 'E',
        scope: {
          title: '=',
          value: '=',
          format: '='
        },
        template: '<div class="panel panel-primary"><div class="panel-heading"><h3 class="panel-title">{{ title }}</h3></div><div class="panel-body"><h2>{{ displayValue }}</h2></div></div>',
        link: function(scope) {
          scope.$watch('value', function(newVal) {
            if (scope.format === 'currency') {
              scope.displayValue = $filter('currency')(newVal);
            } else {
              scope.displayValue = newVal;
            }
          });
        }
      };
    }]);
})();