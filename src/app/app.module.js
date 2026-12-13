(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'ngAnimate',
    'ngResource',
    'creditCardApp.dashboard',
    'creditCardApp.cardManagement',
    'creditCardApp.analytics'
  ]);
})();