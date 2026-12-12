(function() {
  'use strict';
  angular.module('creditCard.management')
    .directive('cardSelector', ['CardManagementService', function(CardManagementService) {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          onSelect: '&'
        },
        template: '<div class="card-selector" ng-class="{\"card-selected\": card.isSelected, \"card-visa\": card.cardType === \"VISA\", \"card-mastercard\": card.cardType === \"MASTERCARD\", \"card-amex\": card.cardType === \"AMEX\"}" ng-click="selectCard()"><div class="card-header"><h4>{{card.cardType}} - {{card.cardNumber}}</h4><span class="card-status" ng-class="{\"status-active\": card.status === \"ACTIVE\", \"status-inactive\": card.status === \"INACTIVE\", \"status-blocked\": card.status === \"BLOCKED\"}">{{card.status | cardStatusFilter}}</span></div><div class="card-body"><p><strong>Holder:</strong> {{card.cardHolderName}}</p><p><strong>Bank:</strong> {{card.issuerBank}}</p><p><strong>Credit Limit:</strong> ₹{{card.creditLimit | number:2}}</p><p><strong>Available:</strong> ₹{{card.availableCredit | number:2}}</p><p><strong>Outstanding:</strong> ₹{{card.outstandingAmount | number:2}}</p><p><strong>Monthly Spend:</strong> ₹{{card.monthlySpend | number:2}}</p><p><strong>Expires:</strong> {{card.expiryDate}}</p></div></div>',
        link: function(scope, element, attrs) {
          scope.selectCard = function() {
            scope.card.isSelected = true;
            scope.onSelect({card: scope.card});
          };
        }
      };
    }]);
})();