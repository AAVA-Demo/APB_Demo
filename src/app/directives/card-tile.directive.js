(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('cardTile', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          onSelect: '&'
        },
        templateUrl: 'src/app/directives/card-tile.template.html'
      };
    }]);
})();