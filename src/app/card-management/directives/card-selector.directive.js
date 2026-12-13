(function() {
  'use strict';
  angular.module('creditCardManagementModule')
    .directive('cardSelector', [function() {
      return {
        restrict: 'E',
        scope: {
          card: '<',
          selected: '<',
          onSelect: '&'
        },
        template: '<div class="card-item" ng-class="{selected: selected}" ng-click="selectCard()">' +
                  '<div class="card-header">' +
                  '<div>' +
                  '<div class="card-number">{{card.cardNumber}}</div>' +
                  '<div class="card-type">{{card.cardType}}</div>' +
                  '</div>' +
                  '<span class="card-status" ng-class="card.status.toLowerCase()">{{card.status}}</span>' +
                  '</div>' +
                  '<div class="card-details">' +
                  '<div><strong>Holder:</strong> {{card.cardHolderName}}</div>' +
                  '<div><strong>Credit Limit:</strong> {{card.creditLimit | currency:"₹":0}}</div>' +
                  '<div><strong>Available:</strong> {{card.availableCredit | currency:"₹":0}}</div>' +
                  '<div><strong>Outstanding:</strong> {{card.outstandingAmount | currency:"₹":0}}</div>' +
                  '<div><strong>Monthly Spend:</strong> {{card.monthlySpend | currency:"₹":0}}</div>' +
                  '<div><strong>Expires:</strong> {{card.expiryDate}}</div>' +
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