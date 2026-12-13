(function() {
  'use strict';
  angular.module('analyticsModule').directive('categoryFilter', ['TransactionCategorizationService', function(TransactionCategorizationService) {
    return {
      restrict: 'E',
      scope: {
        onFilter: '&'
      },
      template: '<div class="form-group"><label>Filter by Category:</label><select class="form-control" ng-model="selectedCategory" ng-options="cat for cat in categories" ng-change="applyFilter()"><option value="">All Categories</option></select></div>',
      link: function(scope, element, attrs) {
        scope.categories = TransactionCategorizationService.getCategories();
        scope.selectedCategory = '';
        scope.applyFilter = function() {
          scope.onFilter({ category: scope.selectedCategory });
        };
      }
    };
  }]);
})();