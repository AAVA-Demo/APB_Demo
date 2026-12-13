(function() {
  'use strict';
  angular.module('app.dashboard')
    .directive('creditCardOverview', ['CreditCardService', function(CreditCardService) {
      return {
        restrict: 'E',
        scope: {
          cards: '='
        },
        template: '<div class="row">' +
                  '  <div class="col-md-4 col-sm-6" ng-repeat="card in cards track by card.cardId">' +
                  '    <div class="credit-card-item">' +
                  '      <h5><strong>{{ card.cardType }}</strong> {{ card.cardNumber }}</h5>' +
                  '      <p><strong>Card Holder:</strong> {{ card.cardHolderName }}</p>' +
                  '      <p><strong>Credit Limit:</strong> {{ card.totalCreditLimit | currency:"₹":0 }}</p>' +
                  '      <p><strong>Available Credit:</strong> <span class="text-success">{{ card.availableCredit | currency:"₹":0 }}</span></p>' +
                  '      <p><strong>Outstanding:</strong> <span class="text-danger">{{ card.outstandingAmount | currency:"₹":0 }}</span></p>' +
                  '      <p><strong>Monthly Spend:</strong> {{ card.monthlySpend | currency:"₹":0 }}</p>' +
                  '      <a href="#!/transactions/{{ card.cardId }}" class="btn btn-primary btn-sm">View Transactions</a>' +
                  '    </div>' +
                  '  </div>' +
                  '</div>'
      };
    }]);
})();