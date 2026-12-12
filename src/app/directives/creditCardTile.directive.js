(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('creditCardTile', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          onSelect: '&'
        },
        templateUrl: 'src/app/directives/creditCardTile.template.html',
        link: function(scope, element, attrs) {
          scope.selectCard = function() {
            if (scope.onSelect) {
              scope.onSelect({ card: scope.card });
            }
          };
        }
      };
    }]);
})();