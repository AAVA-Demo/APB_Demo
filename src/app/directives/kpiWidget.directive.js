(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('kpiWidget', [function() {
      return {
        restrict: 'E',
        scope: {
          title: '@',
          value: '=',
          unit: '@',
          icon: '@'
        },
        template: '<div class="kpi-widget panel panel-default">' +
                  '  <div class="panel-body">' +
                  '    <div class="kpi-icon"><i class="glyphicon" ng-class="icon"></i></div>' +
                  '    <div class="kpi-content">' +
                  '      <h4>{{title}}</h4>' +
                  '      <h2>{{unit}}{{value | number:2}}</h2>' +
                  '    </div>' +
                  '  </div>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.$watch('value', function(newVal) {
            if (newVal !== undefined && newVal !== null) {
              element.find('h2').text(scope.unit + newVal.toFixed(2));
            }
          });
        }
      };
    }]);
})();