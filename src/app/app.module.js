(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'creditCard.auth',
    'creditCard.dashboard',
    'creditCard.management',
    'creditCard.analytics'
  ]);
})();