(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'ngResource',
    'creditCardApp.dashboard',
    'creditCardApp.cards',
    'creditCardApp.analytics'
  ]);
})();