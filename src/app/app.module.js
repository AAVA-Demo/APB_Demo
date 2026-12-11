(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'creditCardDashboard',
    'transactionManagement',
    'spendingAnalytics'
  ]);
})();