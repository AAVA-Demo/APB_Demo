(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'ngResource',
    'chart.js',
    'creditCardDashboard',
    'ccDashboard',
    'cardManagement',
    'multiCardManagement',
    'spendingAnalytics',
    'transactionInsights'
  ]);
})();