(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'ngResource',
    'chart.js',
    'dashboardModule',
    'cardManagementModule',
    'spendingAnalyticsModule'
  ]);
  angular.module('dashboardModule', ['ngRoute']);
  angular.module('cardManagementModule', ['ngRoute']);
  angular.module('spendingAnalyticsModule', ['ngRoute', 'chart.js']);
})();