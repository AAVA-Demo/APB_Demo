(function() {
  'use strict';
  angular.module('dashboardModule')
    .factory('KpiDataFactory', [function() {
      return {
        process: function(rawData) {
          if (!rawData) {
            return {
              monthlySpend: { title: 'Monthly Spend', value: 0, format: 'currency', trend: 'neutral', trendValue: 0, icon: 'glyphicon-credit-card' },
              totalCreditLimit: { title: 'Total Credit Limit', value: 0, format: 'currency', trend: 'neutral', trendValue: 0, icon: 'glyphicon-stats' },
              availableCredit: { title: 'Available Credit', value: 0, format: 'currency', trend: 'neutral', trendValue: 0, icon: 'glyphicon-ok-circle' },
              outstandingAmount: { title: 'Outstanding Amount', value: 0, format: 'currency', trend: 'neutral', trendValue: 0, icon: 'glyphicon-exclamation-sign' },
              lastUpdated: new Date()
            };
          }
          var creditUtilization = rawData.totalCreditLimit > 0 ? (rawData.outstandingAmount / rawData.totalCreditLimit * 100) : 0;
          return {
            monthlySpend: {
              title: 'Monthly Spend',
              value: rawData.monthlySpend || 0,
              format: 'currency',
              trend: rawData.monthlySpendTrend || 'neutral',
              trendValue: rawData.monthlySpendChange || 0,
              icon: 'glyphicon-credit-card'
            },
            totalCreditLimit: {
              title: 'Total Credit Limit',
              value: rawData.totalCreditLimit || 0,
              format: 'currency',
              trend: 'neutral',
              trendValue: 0,
              icon: 'glyphicon-stats'
            },
            availableCredit: {
              title: 'Available Credit',
              value: rawData.availableCredit || 0,
              format: 'currency',
              trend: rawData.availableCreditTrend || 'neutral',
              trendValue: rawData.availableCreditChange || 0,
              icon: 'glyphicon-ok-circle'
            },
            outstandingAmount: {
              title: 'Outstanding Amount',
              value: rawData.outstandingAmount || 0,
              format: 'currency',
              trend: rawData.outstandingTrend || 'neutral',
              trendValue: rawData.outstandingChange || 0,
              icon: 'glyphicon-exclamation-sign'
            },
            creditUtilization: creditUtilization,
            lastUpdated: new Date()
          };
        }
      };
    }]);
})();