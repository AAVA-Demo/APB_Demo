(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .directive('kpiCard', [function() {
      return {
        restrict: 'E',
        scope: {
          title: '@',
          value: '@',
          icon: '@',
          trend: '@'
        },
        template: '<div class="kpi-card">' +
                  '  <h3><i class="fa fa-{{icon}}"></i> {{title}}</h3>' +
                  '  <div class="value">{{value}}</div>' +
                  '  <div ng-if="trend" class="trend">' +
                  '    <span ng-class="{\"text-success\": trend > 0, \"text-danger\": trend < 0}">' +
                  '      <i class="fa" ng-class="{\"fa-arrow-up\": trend > 0, \"fa-arrow-down\": trend < 0}"></i> {{trend}}%' +
                  '    </span>' +
                  '  </div>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.$watch('value', function(newVal) {
            if (newVal && !isNaN(newVal)) {
              scope.value = '$' + parseFloat(newVal).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
            }
          });
        }
      };
    }]);
})();