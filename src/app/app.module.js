(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'ngAnimate',
    'chart.js',
    'creditCardApp.dashboard',
    'creditCardApp.cardManagement',
    'creditCardApp.analytics'
  ]);
})();