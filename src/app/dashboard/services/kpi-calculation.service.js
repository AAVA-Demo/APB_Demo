(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .service('KPICalculationService', ['$q', 'CreditCardDataFactory', KPICalculationService]);
  function KPICalculationService($q, CreditCardDataFactory) {
    var self = this;
    self.calculateKPIs = function() {
      return CreditCardDataFactory.getAllCards()
        .then(function(cards) {
          if (!cards || cards.length === 0) {
            return self.getEmptyKPIs();
          }
          var monthlySpend = 0;
          var totalCreditLimit = 0;
          var availableCredit = 0;
          var outstandingAmount = 0;
          cards.forEach(function(card) {
            monthlySpend += card.currentMonthSpend || 0;
            totalCreditLimit += card.creditLimit || 0;
            availableCredit += card.availableCredit || 0;
            outstandingAmount += card.outstandingAmount || 0;
          });
          return {
            monthlySpend: monthlySpend,
            totalCreditLimit: totalCreditLimit,
            availableCredit: availableCredit,
            outstandingAmount: outstandingAmount,
            lastUpdated: new Date()
          };
        })
        .catch(function(error) {
          console.error('KPI calculation error:', error);
          return $q.reject(error);
        });
    };
    self.getEmptyKPIs = function() {
      return {
        monthlySpend: 0,
        totalCreditLimit: 0,
        availableCredit: 0,
        outstandingAmount: 0,
        lastUpdated: new Date()
      };
    };
  }
})();