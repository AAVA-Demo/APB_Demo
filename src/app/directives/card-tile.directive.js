(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('cardTile', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          onViewTrends: '&'
        },
        template: '<div class="panel panel-default card-tile">' +
                  '  <div class="panel-heading">' +
                  '    <h4>{{ card.cardType }}</h4>' +
                  '  </div>' +
                  '  <div class="panel-body">' +
                  '    <p><strong>Card Number:</strong> {{ card.cardNumber }}</p>' +
                  '    <p><strong>Credit Limit:</strong> ₹{{ card.creditLimit | number:0 }}</p>' +
                  '    <p><strong>Available Credit:</strong> ₹{{ card.availableCredit | number:0 }}</p>' +
                  '    <p><strong>Outstanding Balance:</strong> ₹{{ card.outstandingBalance | number:0 }}</p>' +
                  '    <button class="btn btn-primary btn-sm" ng-click="onViewTrends()">View Trends</button>' +
                  '  </div>' +
                  '</div>'
      };
    }]);
})();