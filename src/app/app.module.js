(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ui.router',
    'ngAnimate',
    'creditCard.dashboard',
    'creditCard.transactions',
    'creditCard.analytics'
  ]);
})();