(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'ui.bootstrap',
    'creditCard.dashboard',
    'creditCard.management',
    'creditCard.analytics'
  ]);
})();