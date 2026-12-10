(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'creditcard.dashboard',
    'creditcard.transactions',
    'creditcard.analytics'
  ]);
})();