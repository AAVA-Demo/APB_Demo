(function() {
  'use strict';
  angular.module('creditCard.directives')
    .directive('categoryFilter', [function() {
      return {
        restrict: 'E',
        scope: {
          onFilter: '&'
        },
        template: '<div class="filter-panel"><div class="row"><div class="col-md-5"><label>Start Date:</label><input type="date" class="form-control" ng-model="startDate" ng-change="applyFilter()"></div><div class="col-md-5"><label>End Date:</label><input type="date" class="form-control" ng-model="endDate" ng-change="applyFilter()"></div><div class="col-md-2"><label>&nbsp;</label><button class="btn btn-primary btn-block" ng-click="applyFilter()">Apply</button></div></div></div>',
        link: function(scope) {
          scope.startDate = new Date(new Date().setMonth(new Date().getMonth() - 3));
          scope.endDate = new Date();
          scope.applyFilter = function() {
            scope.onFilter({
              dateRange: {
                start: new Date(scope.startDate),
                end: new Date(scope.endDate)
              }
            });
          };
        }
      };
    }]);
})();