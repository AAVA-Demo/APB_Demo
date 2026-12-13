(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'ngResource',
    'ngAnimate',
    'dashboardModule',
    'kpiDashboardModule',
    'creditCardModule',
    'multiCardModule',
    'analyticsModule',
    'spendingAnalyticsModule'
  ]);
  angular.module('dashboardModule', ['ngRoute']);
  angular.module('kpiDashboardModule', ['ngRoute', 'ngResource']);
  angular.module('creditCardModule', ['ngRoute', 'ngResource']);
  angular.module('multiCardModule', ['ngRoute', 'ngAnimate']);
  angular.module('analyticsModule', ['ngRoute']);
  angular.module('spendingAnalyticsModule', ['ngRoute']);
})();