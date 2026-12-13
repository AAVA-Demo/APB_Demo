(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'ngAnimate',
    'ngResource',
    'creditCardDashboard',
    'cardManagement',
    'spendingAnalytics'
  ]);
})();