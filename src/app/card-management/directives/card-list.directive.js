(function() {
  'use strict';
  angular.module('creditCard.management')
    .directive('cardList', cardList);
  function cardList() {
    return {
      restrict: 'E',
      scope: {
        cards: '=',
        onSelect: '&'
      },
      template: '<div class="card-list">' +
                '  <div class="row">' +
                '    <div class="col-xs-12 col-sm-6 col-md-4" ng-repeat="card in cards track by card.cardId">' +
                '      <div class="panel panel-primary card-item" ng-click="selectCard(card)">' +
                '        <div class="panel-heading">{{ card.cardType }} - {{ card.bankName }}</div>' +
                '        <div class="panel-body">' +
                '          <p><strong>Card Number:</strong> {{ card.cardNumber }}</p>' +
                '          <p><strong>Credit Limit:</strong> {{ card.creditLimit | currency }}</p>' +
                '          <p><strong>Outstanding:</strong> {{ card.outstandingAmount | currency }}</p>' +
                '        </div>' +
                '      </div>' +
                '    </div>' +
                '  </div>' +
                '</div>',
      link: function(scope) {
        scope.selectCard = function(card) {
          scope.onSelect({cardId: card.cardId});
        };
      }
    };
  }
})();