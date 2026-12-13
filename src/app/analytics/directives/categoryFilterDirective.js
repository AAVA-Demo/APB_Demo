(function() {
  'use strict';
  angular.module('analyticsModule').directive('categoryFilter', ['$filter', function($filter) {
    return {
      restrict: 'E',
      scope: {
        categories: '=',
        selectedCategory: '=',
        onSelect: '&'
      },
      template: '<div class="form-group"><label>Filter by Category:</label><select class="form-control" ng-model="selectedCategory" ng-change="onSelect({category: selectedCategory})"><option value="">All Categories</option><option ng-repeat="cat in categories" value="{{cat}}">{{cat}}</option></select></div>'
    };
  }]);
})();