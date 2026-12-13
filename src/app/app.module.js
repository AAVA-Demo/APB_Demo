(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'dashboardModule',
    'transactionModule',
    'spendingAnalyticsModule'
  ]);

  angular.module('dashboardModule', ['ngRoute']);
  angular.module('transactionModule', ['ngRoute']);
  angular.module('spendingAnalyticsModule', ['ngRoute']);
})();