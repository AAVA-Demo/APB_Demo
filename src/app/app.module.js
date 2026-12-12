(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'ngResource',
    'creditCardDashboard.module',
    'cardManagement.module',
    'transactionAnalytics.module'
  ]);
})();