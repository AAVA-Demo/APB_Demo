(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('cardItem', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          selected: '=',
          onToggle: '&'
        },
        template: '<div class="card-item" ng-class="{selected: selected}" ng-click="onToggle()"><h4>{{card.cardName}}</h4><div class="card-number">{{card.cardNumber}}</div><div class="card-details"><p><strong>Type:</strong> {{card.cardType}}</p><p><strong>Credit Limit:</strong> {{card.creditLimit | currency}}</p><p><strong>Available:</strong> {{card.availableCredit | currency}}</p><p><strong>Outstanding:</strong> {{card.outstandingAmount | currency}}</p><p><strong>Monthly Spend:</strong> {{card.monthlySpend | currency}}</p></div></div>'
      };
    }]);
})();