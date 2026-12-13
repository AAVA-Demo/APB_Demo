(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .directive('cardDetailsCard', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          selected: '=',
          onSelect: '&'
        },
        templateUrl: 'src/app/card-management/views/card-details-card.html',
        link: function(scope, element, attrs) {
          scope.handleClick = function() {
            scope.onSelect({card: scope.card});
          };
        }
      };
    }]);
})();