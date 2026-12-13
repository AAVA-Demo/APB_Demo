(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'ui.bootstrap',
    'dashboard.module',
    'kpiDashboard.module',
    'transactionManagement.module',
    'cardManagement.module',
    'analytics.module',
    'spendingInsights.module'
  ]);
})();