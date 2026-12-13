(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'creditCardApp.dashboard',
    'creditCardApp.analytics',
    'creditCardApp.cardManagement',
    'creditCardApp.transactions'
  ]);
})();