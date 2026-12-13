(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'ngResource',
    'creditCardDashboard',
    'creditCardManagement',
    'spendingAnalytics'
  ]);
})();