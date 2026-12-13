(function() {
  'use strict';
  angular.module('cardManagement').directive('cardSelector', [function() {
    return {
      restrict: 'E',
      scope: {
        cards: '=',
        selectedCard: '=',
        onSelect: '&'
      },
      template: '<div class="row">' +
                '  <div class="col-md-4 col-sm-6 col-xs-12" ng-repeat="card in cards track by card.cardId">' +
                '    <div class="card-item" ng-class="{selected: card.cardId === selectedCard.cardId}" ng-click="selectCard(card)">' +
                '      <div class="card-number">{{card.cardNumber}}</div>' +
                '      <div class="card-type">{{card.cardType}} - {{card.issuer}}</div>' +
                '    </div>' +
                '  </div>' +
                '</div>',
      link: function(scope) {
        scope.selectCard = function(card) {
          scope.selectedCard = card;
          scope.onSelect({card: card});
        };
      }
    };
  }]);
})();