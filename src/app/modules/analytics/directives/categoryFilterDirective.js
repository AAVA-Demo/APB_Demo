(function() {
  'use strict';
  angular.module('analyticsModule')
    .directive('categoryFilter', ['CATEGORY_CONSTANTS', function(CATEGORY_CONSTANTS) {
      return {
        restrict: 'E',
        scope: {
          selected: '='
        },
        template: '<div class="panel panel-default">' +
                  '<div class="panel-heading">Filter by Category</div>' +
                  '<div class="panel-body">' +
                  '<div class="checkbox" ng-repeat="category in categories">' +
                  '<label><input type="checkbox" ng-model="selectedMap[category]" ng-change="updateSelected()"> {{ category }}</label>' +
                  '</div>' +
                  '</div>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.categories = CATEGORY_CONSTANTS;
          scope.selectedMap = {};
          scope.updateSelected = function() {
            scope.selected = [];
            angular.forEach(scope.selectedMap, function(value, key) {
              if (value) {
                scope.selected.push(key);
              }
            });
          };
        }
      };
    }]);
})();