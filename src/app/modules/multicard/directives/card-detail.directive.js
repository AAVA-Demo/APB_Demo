(function() {
  'use strict';
  angular.module('app.multicard')
    .directive('cardDetail', ['CardTransactionService', function(CardTransactionService) {
      return {
        restrict: 'E',
        scope: {
          card: '=',
          analysis: '='
        },
        template: '<div class="card-detail-container panel panel-info">' +
                  '<div class="panel-heading"><h3 class="panel-title">Card Details</h3></div>' +
                  '<div class="panel-body">' +
                  '<div ng-if="!card"><p class="text-muted">Select a card to view details</p></div>' +
                  '<div ng-if="card">' +
                  '<p><strong>Card Type:</strong> {{card.cardType}}</p>' +
                  '<p><strong>Card Number:</strong> {{card.cardNumber}}</p>' +
                  '<p><strong>Card Holder:</strong> {{card.cardHolderName}}</p>' +
                  '<p><strong>Expiry Date:</strong> {{card.expiryDate}}</p>' +
                  '<p><strong>Total Limit:</strong> {{card.totalLimit | currency}}</p>' +
                  '<p><strong>Current Balance:</strong> {{card.currentBalance | currency}}</p>' +
                  '<p><strong>Available Credit:</strong> {{card.availableCredit | currency}}</p>' +
                  '<hr>' +
                  '<h4>Spend Analysis</h4>' +
                  '<div ng-if="analysis.monthlySpend !== undefined">' +
                  '<p><strong>Monthly Spend:</strong> {{analysis.monthlySpend | currency}}</p>' +
                  '<p><strong>Transaction Count:</strong> {{analysis.transactionCount}}</p>' +
                  '<p><strong>Top Category:</strong> {{analysis.topCategory}}</p>' +
                  '<div ng-if="analysis.spendTrend && analysis.spendTrend.length > 0">' +
                  '<h5>Spend Trend (Last 6 Months)</h5>' +
                  '<ul class="list-unstyled">' +
                  '<li ng-repeat="trend in analysis.spendTrend">{{trend.month}}: {{trend.amount | currency}}</li>' +
                  '</ul>' +
                  '</div>' +
                  '</div>' +
                  '<div ng-if="analysis.monthlySpend === undefined"><p class="text-muted">Loading spend analysis...</p></div>' +
                  '</div>' +
                  '</div>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.$watch('card', function(newCard) {
            if (newCard && newCard.cardId) {
              CardTransactionService.getCardSpendAnalysis(newCard.cardId)
                .then(function(analysis) {
                  scope.analysis = analysis;
                  scope.$apply();
                });
            }
          });
        }
      };
    }]);
})();