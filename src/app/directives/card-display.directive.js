(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('cardDisplayDirective', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '='
        },
        template: '<div class="card-display"><h4>{{ card.cardType }}</h4><p>{{ card.cardNumber }}</p></div>'
      };
    }]);
})();