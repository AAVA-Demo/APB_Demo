(function() {
  'use strict';
  angular.module('app.analytics')
    .directive('analyticsFilter', [function() {
      return {
        restrict: 'E',
        scope: {
          onFilter: '&'
        },
        template: '<div class="filter-panel"><div class="row"><div class="col-md-4"><label>Start Date</label><input type="date" class="form-control" ng-model="startDate"></div><div class="col-md-4"><label>End Date</label><input type="date" class="form-control" ng-model="endDate"></div><div class="col-md-4"><label>&nbsp;</label><button class="btn btn-primary btn-block" ng-click="apply()">Apply Filter</button></div></div></div>',
        link: function(scope) {
          scope.startDate = null;
          scope.endDate = null;
          scope.apply = function() {
            scope.onFilter({ dateRange: { start: scope.startDate, end: scope.endDate } });
          };
        }
      };
    }]);
})();