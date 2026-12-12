(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('cardComparison', ['CardService', function(CardService) {
      return {
        restrict: 'E',
        scope: {
          cardIds: '='
        },
        template: '<div class="card-comparison">' +
                  '<h4>Card Comparison</h4>' +
                  '<table class="table table-bordered">' +
                  '<thead><tr><th>Card</th><th>Credit Limit</th><th>Available</th><th>Outstanding</th></tr></thead>' +
                  '<tbody>' +
                  '<tr ng-repeat="card in cards">' +
                  '<td>{{card.cardNumber}}</td>' +
                  '<td>{{card.creditLimit | currency}}</td>' +
                  '<td>{{card.availableCredit | currency}}</td>' +
                  '<td>{{card.outstandingBalance | currency}}</td>' +
                  '</tr>' +
                  '</tbody>' +
                  '</table>' +
                  '</div>',
        link: function(scope) {
          scope.cards = [];
          if (scope.cardIds && scope.cardIds.length > 0) {
            CardService.getAllCards().then(function(allCards) {
              scope.cards = allCards.filter(function(card) {
                return scope.cardIds.indexOf(card.cardId) !== -1;
              });
            });
          }
        }
      };
    }]);
})();