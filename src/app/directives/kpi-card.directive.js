angular.module('creditCardApp').directive('kpiCard', [function() {
  return {
    restrict: 'E',
    scope: {
      label: '@',
      value: '=',
      format: '@'
    },
    template: '<div class="kpi-card"><div class="kpi-label">{{label}}</div><div class="kpi-value">{{value | currency}}</div></div>',
    link: function(scope, element, attrs) {
      scope.$watch('value', function(newVal, oldVal) {
        if (newVal !== oldVal) {
          element.addClass('kpi-animate');
          setTimeout(function() {
            element.removeClass('kpi-animate');
          }, 500);
        }
      });
    }
  };
}]);