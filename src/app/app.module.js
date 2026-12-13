(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ui.router',
    'creditCardApp.dashboard',
    'creditCardApp.transactions',
    'creditCardApp.analytics'
  ]);
})();