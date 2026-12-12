(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('kpiCalculationService', [function() {
      var self = this;
      self.calculateKPIs = function(cardData) {
        var kpis = [];
        var totalCreditLimit = 0;
        var totalOutstanding = 0;
        var monthlySpend = 0;
        cardData.forEach(function(card) {
          totalCreditLimit += card.creditLimit;
          totalOutstanding += card.outstanding;
          monthlySpend += card.currentMonthSpend;
        });
        var availableCredit = totalCreditLimit - totalOutstanding;
        kpis.push({label: 'Monthly Spend', value: monthlySpend, unit: '$', trend: 'neutral', icon: 'glyphicon-credit-card'});
        kpis.push({label: 'Total Credit Limit', value: totalCreditLimit, unit: '$', trend: 'neutral', icon: 'glyphicon-stats'});
        kpis.push({label: 'Available Credit', value: availableCredit, unit: '$', trend: 'up', icon: 'glyphicon-ok-circle'});
        kpis.push({label: 'Outstanding Amount', value: totalOutstanding, unit: '$', trend: 'down', icon: 'glyphicon-warning-sign'});
        return kpis;
      };
    }]);
})();