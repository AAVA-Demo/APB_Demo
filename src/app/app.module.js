(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'ngAnimate',
    'creditCardApp.dashboard',
    'creditCardApp.cards',
    'creditCardApp.analytics',
    'creditCardApp.services'
  ]);
  angular.module('creditCardApp.dashboard', []);
  angular.module('creditCardApp.cards', []);
  angular.module('creditCardApp.analytics', []);
  angular.module('creditCardApp.services', []);
})();