(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'ui.bootstrap',
    'creditCardApp.dashboard',
    'creditCardApp.cardManagement',
    'creditCardApp.spendingAnalytics'
  ]);
})();