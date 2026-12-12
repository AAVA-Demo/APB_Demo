(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'creditCardApp.dashboard',
    'creditCardApp.cardPortfolio',
    'creditCardApp.analytics'
  ]);
})();