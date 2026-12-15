(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'ngAnimate',
    'ngResource',
    'ngStorage',
    'creditCardDashboard',
    'cardManagement',
    'spendingAnalytics'
  ]);
})();