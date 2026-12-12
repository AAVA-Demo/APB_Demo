(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'chart.js',
    'creditCardApp.dashboard',
    'creditCardApp.transactions',
    'creditCardApp.analytics'
  ]);
})();