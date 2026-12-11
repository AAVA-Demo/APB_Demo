(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'ngResource',
    'creditCardDashboard',
    'multiCardManagement',
    'spendingAnalytics'
  ]);
})();