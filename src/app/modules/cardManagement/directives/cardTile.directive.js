(function() {
  'use strict';
  angular.module('cardManagement')
    .directive('cardTile', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          onSelect: '&'
        },
        template: '<div class="card-tile panel panel-primary" ng-click="selectCard()">' +
                  '<div class="panel-heading">' +
                  '<h4>{{card.cardType}}</h4>' +
                  '</div>' +
                  '<div class="panel-body">' +
                  '<p><strong>Card Number:</strong> {{card.cardNumber}}</p>' +
                  '<p><strong>Credit Limit:</strong> {{card.creditLimit | currency:"$":0}}</p>' +
                  '<p><strong>Available Credit:</strong> {{card.availableCredit | currency:"$":0}}</p>' +
                  '<p><strong>Outstanding Balance:</strong> {{card.outstandingBalance | currency:"$":0}}</p>' +
                  '<p><strong>Monthly Spend:</strong> {{card.monthlySpend | currency:"$":0}}</p>' +
                  '<span class="label" ng-class="{\"label-success\": card.status === \"Active\", \"label-danger\": card.status !== \"Active\"}">{{card.status}}</span>' +
                  '</div>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.selectCard = function() {
            scope.onSelect({ cardId: scope.card.cardId });
          };
        }
      };
    }]);
})();