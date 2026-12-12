(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'ui.bootstrap',
    'toastr',
    'creditCardApp.dashboard',
    'creditCardApp.cardManagement',
    'creditCardApp.analytics'
  ]);
})();