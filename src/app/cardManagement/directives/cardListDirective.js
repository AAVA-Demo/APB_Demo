(function() {
  'use strict';
  angular.module('cardManagement')
    .directive('cardList', function() {
      return {
        restrict: 'E',
        scope: {
          cards: '=',
          onSelect: '&'
        },
        template: '<div class="card-item" ng-repeat="card in cards track by card.cardId" ng-click="onSelect({cardId: card.cardId})">' +
          '<div class="row">' +
          '<div class="col-xs-12 col-sm-6">' +
          '<div class="card-number">{{ card.cardType }} {{ card.cardNumber }}</div>' +
          '<div class="text-muted">{{ card.cardholderName }}</div>' +
          '</div>' +
          '<div class="col-xs-12 col-sm-6 text-right">' +
          '<div><strong>Limit:</strong> ₹{{ card.cardLimit | number }}</div>' +
          '<div><strong>Available:</strong> ₹{{ card.availableCredit | number }}</div>' +
          '<div><strong>Outstanding:</strong> ₹{{ card.outstandingBalance | number }}</div>' +
          '<span class="card-status" ng-class="{\"status-active\": card.status === \"Active\", \"status-blocked\": card.status === \"Blocked\"}">{{ card.status }}</span>' +
          '</div>' +
          '</div>' +
          '</div>'
      };
    });
})();