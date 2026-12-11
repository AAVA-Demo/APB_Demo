(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'creditCardDashboard',
    'cardManagement',
    'transactionAnalytics'
  ]);
})();