(function() {
  'use strict';
  angular.module('creditCard.management')
    .directive('cardDisplay', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          onClick: '&'
        },
        template: '<div class="card-item" ng-click="onClick({cardId: card.cardId})">' +
                  '<div class="card-type">{{card.cardType}}</div>' +
                  '<div class="card-number">{{card.cardNumber}}</div>' +
                  '<div class="row">' +
                  '<div class="col-xs-6"><strong>Credit Limit:</strong> ${{card.creditLimit | number:2}}</div>' +
                  '<div class="col-xs-6"><strong>Available:</strong> ${{card.availableCredit | number:2}}</div>' +
                  '</div>' +
                  '<div class="row">' +
                  '<div class="col-xs-6"><strong>Balance:</strong> ${{card.currentBalance | number:2}}</div>' +
                  '<div class="col-xs-6"><strong>Outstanding:</strong> ${{card.outstandingAmount | number:2}}</div>' +
                  '</div>' +
                  '</div>'
      };
    }]);
})();