(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'angular-storage',
    'creditCard.dashboard',
    'creditCard.management',
    'creditCard.analytics'
  ]);
})();