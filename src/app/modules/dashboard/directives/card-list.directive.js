(function() {
  'use strict';
  angular.module('app.dashboard')
    .directive('cardList', [function() {
      return {
        restrict: 'E',
        scope: {
          cards: '='
        },
        template: '<div class="row">' +
                  '<div class="col-md-6" ng-repeat="card in cards">' +
                  '<div class="card-item">' +
                  '<h4>{{card.cardName}}</h4>' +
                  '<div class="card-number">{{card.cardNumber}}</div>' +
                  '<p><strong>Type:</strong> {{card.cardType}}</p>' +
                  '<p><strong>Credit Limit:</strong> {{card.creditLimit | currency}}</p>' +
                  '<p><strong>Available:</strong> {{card.availableCredit | currency}}</p>' +
                  '<p><strong>Outstanding:</strong> {{card.outstandingBalance | currency}}</p>' +
                  '<p><strong>Due Date:</strong> {{card.dueDate | date}}</p>' +
                  '</div>' +
                  '</div>' +
                  '</div>'
      };
    }]);
})();