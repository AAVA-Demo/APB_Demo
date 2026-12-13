(function() {
  'use strict';
  angular.module('dashboardModule').directive('refreshButton', ['KPIService', function(KPIService) {
    return {
      restrict: 'E',
      scope: {
        userId: '='
      },
      template: '<button class="btn btn-primary" ng-click="refresh()"><i class="glyphicon glyphicon-refresh"></i> Refresh</button>',
      link: function(scope, element, attrs) {
        scope.refresh = function() {
          scope.$parent.vm.loadKPIs(scope.userId);
        };
      }
    };
  }]);
})();