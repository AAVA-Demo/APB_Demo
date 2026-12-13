(function() {
  'use strict';
  angular.module('creditCardApp').service('MetricsCalculatorService', [function() {
    var self = this;
    self.calculateAvailableCredit = function(creditLimit, outstandingAmount) {
      return creditLimit - outstandingAmount;
    };
    self.calculateUtilizationRate = function(outstandingAmount, creditLimit) {
      return creditLimit > 0 ? (outstandingAmount / creditLimit * 100).toFixed(2) : 0;
    };
    self.aggregateTotalCreditLimit = function(cards) {
      return cards.reduce(function(sum, card) { return sum + card.creditLimit; }, 0);
    };
    self.aggregateTotalOutstanding = function(cards) {
      return cards.reduce(function(sum, card) { return sum + card.outstandingAmount; }, 0);
    };
    self.aggregateTotalAvailable = function(cards) {
      return cards.reduce(function(sum, card) { return sum + (card.creditLimit - card.outstandingAmount); }, 0);
    };
  }]);
})();