(function() {
  'use strict';
  angular.module('dashboardModule')
    .directive('creditCardList', [function() {
      return {
        restrict: 'E',
        scope: {
          cards: '='
        },
        template: '<div><div class="card-item" ng-repeat="card in cards"><h4>{{card.cardName}}</h4><p><strong>Card Number:</strong> {{card.cardNumber}}</p><p><strong>Credit Limit:</strong> ${{card.creditLimit | number:2}}</p><p><strong>Available Credit:</strong> ${{card.availableCredit | number:2}}</p><p><strong>Current Balance:</strong> ${{card.currentBalance | number:2}}</p><p><strong>Monthly Spend:</strong> ${{card.monthlySpend | number:2}}</p><span class="label label-success" ng-if="card.status === \'active\'">Active</span></div></div>'
      };
    }]);
})();