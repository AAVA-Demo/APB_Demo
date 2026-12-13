(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .directive('cardFilter', [function() {
      return {
        restrict: 'E',
        scope: {
          filterText: '=',
          onFilter: '&'
        },
        template: '<div class="filter-controls"><input type="text" class="form-control" placeholder="Filter by card type or bank" ng-model="filterText" ng-change="onFilter()"></div>'
      };
    }]);
})();