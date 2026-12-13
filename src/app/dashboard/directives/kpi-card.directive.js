(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .directive('kpiCard', [function() {
      return {
        restrict: 'E',
        scope: {
          title: '=',
          value: '=',
          icon: '=',
          color: '='
        },
        template: '<div class="panel panel-{{ color }}">' +
                  '  <div class="panel-heading">' +
                  '    <div class="row">' +
                  '      <div class="col-xs-3">' +
                  '        <i class="glyphicon {{ icon }} fa-5x"></i>' +
                  '      </div>' +
                  '      <div class="col-xs-9 text-right">' +
                  '        <div class="huge">{{ value | currency }}</div>' +
                  '        <div>{{ title }}</div>' +
                  '      </div>' +
                  '    </div>' +
                  '  </div>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.$watch('value', function(newVal) {
            if (newVal !== undefined && newVal !== null) {
              element.find('.huge').addClass('animated');
            }
          });
        }
      };
    }]);
})();