(function() {
  'use strict';
  angular.module('creditCardModule').directive('cardFilter', ['$filter', function($filter) {
    return {
      restrict: 'E',
      scope: {
        cards: '=',
        filterText: '='
      },
      template: '<div class="form-group"><label>Filter Cards:</label><input type="text" class="form-control" ng-model="filterText" placeholder="Search by card name, type, or number..."></div>'
    };
  }]);
})();