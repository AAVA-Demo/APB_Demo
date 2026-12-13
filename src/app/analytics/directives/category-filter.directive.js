(function() {
  'use strict';
  angular.module('creditCardApp.analytics').directive('categoryFilter', function() {
    return {
      restrict: 'E',
      scope: {
        categories: '=',
        onSelect: '&'
      },
      template: '<div class="form-group"><label>Filter by Category:</label><select class="form-control" ng-model="selectedCategory" ng-change="onSelect({category: selectedCategory})"><option value="">All Categories</option><option ng-repeat="cat in categories" value="{{cat.category}}">{{cat.category}}</option></select></div>'
    };
  });
})();