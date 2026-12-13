(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ui.router',
    'ngAnimate',
    'creditCardApp.dashboard',
    'creditCardApp.cardManagement',
    'creditCardApp.analytics'
  ]);
})();