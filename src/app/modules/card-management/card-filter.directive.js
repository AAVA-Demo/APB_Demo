(function() {
  'use strict';
  angular.module('creditCard.cardManagement')
    .directive('cardFilter', [function() {
      return {
        restrict: 'E',
        scope: {
          onFilter: '&'
        },
        template: '<div class="form-group">' +
                  '<label for="cardFilterInput">Filter Cards:</label>' +
                  '<input type="text" id="cardFilterInput" class="form-control" ng-model="filterText" ng-change="filter()" placeholder="Search by card name or type...">' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.filterText = '';
          scope.filter = function() {
            scope.onFilter({filterText: scope.filterText});
          };
        }
      };
    }]);
})();