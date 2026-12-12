(function() {
  'use strict';
  angular.module('dashboardModule')
    .directive('creditcardList', [function() {
      return {
        restrict: 'E',
        scope: {
          cards: '='
        },
        template: '<div class="row">' +
                  '<div class="col-xs-12 col-sm-6 col-md-4" ng-repeat="card in cards track by card.cardId">' +
                  '<div class="credit-card">' +
                  '<div class="card-name">{{card.cardName}}</div>' +
                  '<div class="card-number">{{card.cardNumber}}</div>' +
                  '<div class="card-balance">${{card.outstandingBalance | number:2}}</div>' +
                  '<div>Credit Limit: ${{card.creditLimit | number:2}}</div>' +
                  '<div>Available: ${{card.availableCredit | number:2}}</div>' +
                  '<div>Due Date: {{card.dueDate | date:"MMM dd, yyyy"}}</div>' +
                  '</div>' +
                  '</div>' +
                  '</div>'
      };
    }]);
})();