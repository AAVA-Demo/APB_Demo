(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('kpiCard', [function() {
      return {
        restrict: 'E',
        scope: {
          title: '=',
          value: '=',
          icon: '=',
          type: '='
        },
        template: '<div class="panel panel-{{type}}">' +
                  '  <div class="panel-heading">' +
                  '    <div class="row">' +
                  '      <div class="col-xs-3">' +
                  '        <i class="glyphicon {{icon}} fa-5x"></i>' +
                  '      </div>' +
                  '      <div class="col-xs-9 text-right">' +
                  '        <div class="huge">${{value | number:2}}</div>' +
                  '        <div>{{title}}</div>' +
                  '      </div>' +
                  '    </div>' +
                  '  </div>' +
                  '</div>'
      };
    }]);
})();