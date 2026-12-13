(function() {
  'use strict';
  angular.module('dashboardModule')
    .directive('kpiWidget', ['$filter', function($filter) {
      return {
        restrict: 'E',
        scope: {
          kpi: '='
        },
        template: '<div class="panel panel-{{ kpi.class }}">' +
                  '<div class="panel-heading">' +
                  '<span class="glyphicon {{ kpi.icon }}"></span> {{ kpi.label }}' +
                  '</div>' +
                  '<div class="panel-body">' +
                  '<h2>{{ kpi.value | currencyFormat }}</h2>' +
                  '</div>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.$watch('kpi.value', function(newVal) {
            if (newVal && scope.kpi.label === 'Outstanding Amount' && newVal > 5000) {
              element.find('.panel').removeClass('panel-' + scope.kpi.class).addClass('panel-danger');
            }
          });
        }
      };
    }]);
})();