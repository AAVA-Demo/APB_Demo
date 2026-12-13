(function() {
  'use strict';
  angular.module('creditCard.management').component('cardList', {
    bindings: {
      cards: '<',
      onSelect: '&',
      comparisonMode: '<',
      onCompare: '&'
    },
    template: '<div class="row">' +
              '<div class="col-md-4" ng-repeat="card in $ctrl.cards">' +
              '<div class="card-item" ng-click="$ctrl.handleClick(card)">' +
              '<div class="card-number">{{card.cardNumber}}</div>' +
              '<div class="card-bank">{{card.bankName}} - {{card.cardType}}</div>' +
              '<div class="card-limit">Limit: ₹{{card.creditLimit | number:0}}</div>' +
              '<div class="card-limit">Available: ₹{{card.availableCredit | number:0}}</div>' +
              '<div class="card-limit">Outstanding: ₹{{card.outstandingAmount | number:0}}</div>' +
              '<button class="btn btn-sm btn-info" ng-if="$ctrl.comparisonMode" ng-click="$ctrl.onCompare({card: card}); $event.stopPropagation();">Compare</button>' +
              '</div>' +
              '</div>' +
              '</div>',
    controller: ['$scope', function($scope) {
      const ctrl = this;
      ctrl.handleClick = function(card) {
        if (!ctrl.comparisonMode) {
          ctrl.onSelect({ cardId: card.cardId });
        }
      };
    }]
  });
})();