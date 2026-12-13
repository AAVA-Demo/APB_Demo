(function() {
  'use strict';
  angular.module('creditCard.management')
    .directive('cardList', ['CardManagementService', cardList]);

  function cardList(CardManagementService) {
    return {
      restrict: 'E',
      scope: {
        cards: '=',
        onSelect: '&'
      },
      template: '<div class="card-list">' +
                '  <div ng-repeat="card in cards track by card.cardId" class="card-item panel panel-default">' +
                '    <div class="panel-heading">' +
                '      <input type="checkbox" ng-click="selectCard(card)"> ' +
                '      <strong>{{card.cardType}} - {{card.cardNumber}}</strong>' +
                '    </div>' +
                '    <div class="panel-body">' +
                '      <p><strong>Holder:</strong> {{card.cardHolderName}}</p>' +
                '      <p><strong>Credit Limit:</strong> {{card.creditLimit | currency}}</p>' +
                '      <p><strong>Available Credit:</strong> {{card.availableCredit | currency}}</p>' +
                '      <p><strong>Outstanding:</strong> {{card.outstandingAmount | currency}}</p>' +
                '      <p><strong>Monthly Spend:</strong> {{card.monthlySpend | currency}}</p>' +
                '      <p><strong>Status:</strong> <span class="label" ng-class="{\"label-success\": card.status === \"Active\", \"label-danger\": card.status !== \"Active\"}">{{card.status}}</span></p>' +
                '      <p><strong>Utilization Rate:</strong> {{card.metrics.utilizationRate}}%</p>' +
                '    </div>' +
                '  </div>' +
                '</div>',
      link: function(scope) {
        scope.selectCard = function(card) {
          scope.onSelect({ card: card });
        };
      }
    };
  }
})();