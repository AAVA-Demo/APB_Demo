(function() {
  'use strict';
  angular.module('creditCardApp', ['ngRoute', 'ngResource', 'dashboardModule', 'creditCardModule', 'analyticsModule']);
  angular.module('dashboardModule', []);
  angular.module('creditCardModule', []);
  angular.module('analyticsModule', []);
})();