(function() {
  'use strict';
  angular.module('creditCardModule')
    .directive('cardListItem', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          onSelect: '&'
        },
        template: '<div class="card-item panel panel-default" ng-click="onSelect({cardId: card.cardId})">' +
                  '<div class="panel-body">' +
                  '<h4>{{card.bankName}} - {{card.cardType}}</h4>' +
                  '<p class="card-number">{{card.cardNumber}}</p>' +
                  '<div class="row">' +
                  '<div class="col-xs-6"><strong>Credit Limit:</strong> ₹{{card.creditLimit | number:0}}</div>' +
                  '<div class="col-xs-6"><strong>Available:</strong> ₹{{card.availableCredit | number:0}}</div>' +
                  '</div>' +
                  '<div class="row">' +
                  '<div class="col-xs-6"><strong>Outstanding:</strong> ₹{{card.outstandingAmount | number:0}}</div>' +
                  '<div class="col-xs-6"><strong>Monthly Spend:</strong> ₹{{card.monthlySpend | number:0}}</div>' +
                  '</div>' +
                  '</div>' +
                  '</div>'
      };
    }]);
})();