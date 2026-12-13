(function() {
  'use strict';
  angular.module('app.cardManagement')
    .directive('cardUtilization', function() {
      return {
        restrict: 'E',
        scope: {
          utilization: '='
        },
        template: '<div class="utilization-indicator">' +
                  '<span class="badge" ng-class="getUtilizationClass()">{{utilization}}%</span>' +
                  '</div>',
        link: function(scope) {
          scope.getUtilizationClass = function() {
            const util = parseFloat(scope.utilization);
            if (util < 30) return 'badge-success';
            if (util < 70) return 'badge-warning';
            return 'badge-danger';
          };
        }
      };
    });
})();