(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardModel', [function() {
      function CreditCard() {
        this.cardId = '';
        this.cardNumber = '';
        this.cardHolderName = '';
        this.cardType = '';
        this.creditLimit = 0;
        this.currentBalance = 0;
        this.availableCredit = 0;
        this.outstandingAmount = 0;
        this.monthlySpend = 0;
        this.utilizationRate = 0;
        this.expiryDate = '';
        this.status = '';
      }
      return CreditCard;
    }])
    .factory('CardComparisonModel', [function() {
      function CardComparison() {
        this.cards = [];
        this.comparisonMetrics = [];
      }
      function ComparisonMetric() {
        this.metricName = '';
        this.cardValues = {};
      }
      return {
        CardComparison: CardComparison,
        ComparisonMetric: ComparisonMetric
      };
    }]);
})();