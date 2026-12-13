(function() {
  'use strict';
  angular.module('app.cardManagement')
    .directive('cardList', [function() {
      return {
        restrict: 'E',
        scope: {
          cards: '=',
          onSelect: '&'
        },
        template: '<div class="row"><div class="col-xs-12 col-sm-6 col-md-4" ng-repeat="card in cards track by card.cardId"><div class="card-item" ng-click="onSelect({cardId: card.cardId})"><div class="card-number">{{card.cardNumber}}</div><p><strong>{{card.cardHolderName}}</strong></p><p>{{card.cardType}} | <span class="card-status" ng-class="{active: card.status === \'Active\'}">{{card.status}}</span></p><p>Limit: {{card.creditLimit | currency:"₹":0}} | Available: {{card.availableCredit | currency:"₹":0}}</p></div></div></div>'
      };
    }]);
})();