(function() {
  'use strict';
  angular.module('creditCard.management')
    .directive('cardCard', cardCard);
  function cardCard() {
    return {
      restrict: 'E',
      scope: {
        card: '=',
        onSelect: '&',
        selected: '='
      },
      template: '<div class="panel" ng-class="{\"panel-primary\": selected, \"panel-default\": !selected}" ng-click="selectCard()" style="cursor: pointer;">' +
                '  <div class="panel-heading">' +
                '    <h3 class="panel-title">{{ card.cardType }} ****{{ card.cardNumber }}</h3>' +
                '  </div>' +
                '  <div class="panel-body">' +
                '    <p><strong>Credit Limit:</strong> ${{ card.creditLimit | number:2 }}</p>' +
                '    <p><strong>Available:</strong> ${{ card.availableCredit | number:2 }}</p>' +
                '    <p><strong>Outstanding:</strong> ${{ card.outstandingAmount | number:2 }}</p>' +
                '    <p><strong>Monthly Spend:</strong> ${{ card.monthlySpend | number:2 }}</p>' +
                '  </div>' +
                '</div>',
      link: function(scope, element, attrs) {
        scope.selectCard = function() {
          scope.onSelect();
        };
      }
    };
  }
})();