(function() {
  'use strict';
  angular.module('app.cardManagement').directive('cardList', [function() {
    return {
      restrict: 'E',
      scope: {
        cards: '=',
        onSelect: '&',
        isSelected: '&'
      },
      template: '<div class="row"><div class="col-md-4" ng-repeat="card in cards track by card.cardId"><div class="card-item" ng-class="{\"selected\": isSelected({card: card})}" ng-click="onSelect({card: card})" style="cursor: pointer;"><h4>{{card.cardType}} - {{card.cardNumber}}</h4><p><strong>Bank:</strong> {{card.issuerBank}}</p><p><strong>Credit Limit:</strong> ₹{{card.creditLimit | number}}</p><p><strong>Available Credit:</strong> ₹{{card.availableCredit | number}}</p><p><strong>Outstanding:</strong> ₹{{card.outstandingAmount | number}}</p></div></div></div>'
    };
  }]);
})();