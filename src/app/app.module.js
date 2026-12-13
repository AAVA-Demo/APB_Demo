(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'ngResource',
    'chart.js',
    'creditCardApp.dashboard',
    'creditCardApp.creditCards',
    'creditCardApp.analytics'
  ]);
})();