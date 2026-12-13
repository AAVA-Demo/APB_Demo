(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ui.router',
    'creditCardApp.dashboard',
    'creditCardApp.cardManagement',
    'creditCardApp.analytics'
  ]);
})();