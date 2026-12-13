(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('cardDetails', ['CardManagementService', function(CardManagementService) {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          spendSummary: '='
        },
        template: '<div class="card-details panel panel-info" ng-if="card">' +
                  '<div class="panel-heading">' +
                  '<h3>Card Details</h3>' +
                  '</div>' +
                  '<div class="panel-body">' +
                  '<div class="row">' +
                  '<div class="col-md-6">' +
                  '<p><strong>Card Holder:</strong> {{card.cardHolderName}}</p>' +
                  '<p><strong>Card Number:</strong> {{card.cardNumber}}</p>' +
                  '<p><strong>Card Type:</strong> {{card.cardType}}</p>' +
                  '<p><strong>Expiry Date:</strong> {{card.expiryDate}}</p>' +
                  '<p><strong>Status:</strong> <span class="label" ng-class="{\"label-success\": card.status === \"Active\", \"label-danger\": card.status !== \"Active\"}">{{card.status}}</span></p>' +
                  '</div>' +
                  '<div class="col-md-6">' +
                  '<p><strong>Credit Limit:</strong> {{card.creditLimit | currency:"$":0}}</p>' +
                  '<p><strong>Available Credit:</strong> {{card.availableCredit | currency:"$":0}}</p>' +
                  '<p><strong>Outstanding Balance:</strong> {{card.outstandingBalance | currency:"$":0}}</p>' +
                  '<p><strong>Monthly Spend:</strong> {{card.monthlySpend | currency:"$":0}}</p>' +
                  '</div>' +
                  '</div>' +
                  '<div class="row" ng-if="spendSummary">' +
                  '<div class="col-md-12">' +
                  '<h4>Spend Analysis</h4>' +
                  '<p><strong>Transaction Count:</strong> {{spendSummary.transactionCount}}</p>' +
                  '<p><strong>Last Transaction:</strong> {{spendSummary.lastTransactionDate | date:"medium"}}</p>' +
                  '</div>' +
                  '</div>' +
                  '</div>' +
                  '</div>',
        link: function(scope, element, attrs) {
        }
      };
    }]);
})();