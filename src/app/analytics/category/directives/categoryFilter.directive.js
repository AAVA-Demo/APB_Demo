(function() {
  'use strict';
  angular.module('analytics.categoryModule')
    .directive('categoryFilter', [function() {
      return {
        restrict: 'E',
        scope: {
          onFilter: '&'
        },
        template: '<div class="filter-panel"><div class="row"><div class="col-md-4"><label>Start Date:</label><input type="date" class="form-control" ng-model="filterCriteria.startDate" ng-change="applyFilter()"></div><div class="col-md-4"><label>End Date:</label><input type="date" class="form-control" ng-model="filterCriteria.endDate" ng-change="applyFilter()"></div><div class="col-md-4"><label>Category:</label><select class="form-control" ng-model="filterCriteria.category" ng-change="applyFilter()"><option value="">All Categories</option><option value="Food & Dining">Food & Dining</option><option value="Fuel">Fuel</option><option value="Shopping">Shopping</option><option value="Travel">Travel</option><option value="Entertainment">Entertainment</option><option value="Utilities">Utilities</option><option value="Healthcare">Healthcare</option><option value="Education">Education</option><option value="Miscellaneous">Miscellaneous</option></select></div></div></div>',
        link: function(scope) {
          scope.filterCriteria = {};
          scope.applyFilter = function() {
            scope.onFilter({ filterCriteria: scope.filterCriteria });
          };
        }
      };
    }]);
})();