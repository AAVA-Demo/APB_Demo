(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'creditCardApp.dashboard',
    'creditCardApp.cards',
    'creditCardApp.analytics'
  ]);
})();