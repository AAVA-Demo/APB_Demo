(function() {
  'use strict';
  angular.module('portfolio.module').directive('creditCardTile', CreditCardTileDirective);
  CreditCardTileDirective.$inject = [];
  function CreditCardTileDirective() {
    return {
      restrict: 'E',
      scope: {
        card: '='
      },
      templateUrl: 'src/app/portfolio/views/creditCardTile.html'
    };
  }
})();