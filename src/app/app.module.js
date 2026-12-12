(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'ngResource',
    'creditCardApp.dashboard',
    'creditCardApp.cardManagement',
    'creditCardApp.analytics'
  ]);
})();