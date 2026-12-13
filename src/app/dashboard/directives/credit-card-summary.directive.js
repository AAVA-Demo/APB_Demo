(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .directive('creditCardSummary', [function() {
      return {
        restrict: 'E',
        scope: {
          cards: '<'
        },
        template: '<div>' +
                  '<div class="card-summary" ng-repeat="card in cards">' +
                  '<h4>{{ card.cardName }} <small>{{ card.cardType }} - ****{{ card.lastFourDigits }}</small></h4>' +
                  '<div class="row">' +
                  '<div class="col-xs-6 col-sm-3"><strong>Credit Limit:</strong> {{ card.creditLimit | currency }}</div>' +
                  '<div class="col-xs-6 col-sm-3"><strong>Available:</strong> {{ card.availableCredit | currency }}</div>' +
                  '<div class="col-xs-6 col-sm-3"><strong>Outstanding:</strong> {{ card.outstandingAmount | currency }}</div>' +
                  '<div class="col-xs-6 col-sm-3"><strong>Monthly Spend:</strong> {{ card.monthlySpend | currency }}</div>' +
                  '</div>' +
                  '</div>' +
                  '</div>'
      };
    }]);
})();