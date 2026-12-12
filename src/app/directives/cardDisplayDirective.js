(function() {
  'use strict';
  angular.module('creditCardApp').directive('cardDisplayDirective', [function() {
    return {
      restrict: 'E',
      scope: {
        card: '=',
        onSelect: '&'
      },
      templateUrl: 'src/app/views/card-display-template.html',
      link: function(scope, element, attrs) {
        scope.selectCard = function() {
          scope.onSelect({ card: scope.card });
        };
      }
    };
  }]);
})();