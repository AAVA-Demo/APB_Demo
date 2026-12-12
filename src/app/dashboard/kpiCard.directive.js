(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .directive('kpiCard', function() {
      return {
        restrict: 'E',
        scope: {
          title: '@',
          value: '=',
          icon: '@',
          color: '@'
        },
        template: '<div class="panel panel-{{color || \'default\'}}">' +
                  '  <div class="panel-heading">' +
                  '    <h3 class="panel-title"><i class="glyphicon glyphicon-{{icon}}"></i> {{title}}</h3>' +
                  '  </div>' +
                  '  <div class="panel-body">' +
                  '    <h2 class="text-center">{{value | currency}}</h2>' +
                  '  </div>' +
                  '</div>'
      };
    });
})();