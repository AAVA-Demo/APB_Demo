(function() {
  'use strict';
  angular.module('app.cards').directive('cardDetailsCard', cardDetailsCard);
  function cardDetailsCard() {
    return {
      restrict: 'E',
      scope: { card: '=' },
      templateUrl: 'src/app/cards/card-details-card.template.html'
    };
  }
})();