(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('KPIAggregatorFactory', [function() {
      return {
        computeKPIs: function(cardData) {
          const cards = cardData.cards || [];
          let totalCreditLimit = 0;
          let totalOutstanding = 0;
          let totalAvailableCredit = 0;
          cards.forEach(function(card) {
            totalCreditLimit += card.creditLimit;
            totalOutstanding += card.outstandingAmount;
            totalAvailableCredit += card.availableCredit;
          });
          const monthlySpend = Math.floor(Math.random() * 20000) + 10000;
          return {
            monthlySpend: monthlySpend,
            totalCreditLimit: totalCreditLimit,
            availableCredit: totalAvailableCredit,
            outstandingAmount: totalOutstanding,
            lastUpdated: new Date()
          };
        }
      };
    }]);