(function() {
  'use strict';
  angular.module('cardManagement.module')
    .directive('cardListItem', function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          onSelect: '&'
        },
        template: '<div class="panel panel-default card-item" ng-click="onSelect({cardId: card.cardId})" style="cursor: pointer;">' +
                  '<div class="panel-body">' +
                  '<h4>{{card.cardType}} - {{card.issuerName}}</h4>' +
                  '<p><strong>Card Number:</strong> {{card.cardNumber | cardMask}}</p>' +
                  '<p><strong>Card Holder:</strong> {{card.cardHolderName}}</p>' +
                  '<p><strong>Credit Limit:</strong> {{card.creditLimit | currencyFormat}}</p>' +
                  '<p><strong>Available Credit:</strong> {{card.availableCredit | currencyFormat}}</p>' +
                  '<p><strong>Outstanding:</strong> {{card.outstandingAmount | currencyFormat}}</p>' +
                  '<span class="label" ng-class="card.isActive ? \'label-success\' : \'label-danger\'">{{card.isActive ? \'Active\' : \'Inactive\'}}</span>' +
                  '</div>' +
                  '</div>'
      };
    });
})();