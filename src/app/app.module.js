(function() {
  'use strict';
  angular.module('creditCardApp', ['ngRoute', 'creditCardApp.dashboard', 'creditCardApp.cards', 'creditCardApp.analytics']);
  angular.module('creditCardApp.dashboard', []);
  angular.module('creditCardApp.cards', []);
  angular.module('creditCardApp.analytics', []);
})();