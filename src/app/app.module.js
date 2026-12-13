(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'creditCard.dashboard',
    'creditCard.cardManagement',
    'creditCard.analytics'
  ]);
})();