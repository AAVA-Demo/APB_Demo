(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'dashboard.financialModule',
    'creditCard.managementModule',
    'analytics.categoryModule'
  ]);
})();