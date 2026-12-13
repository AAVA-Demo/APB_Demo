(function() {
  'use strict';
  angular.module('creditCardApp', [
    'ngRoute',
    'app.dashboard',
    'app.cardManagement',
    'app.analytics',
    'app.transactionAnalytics',
    'app.ccDashboard',
    'app.cardMonitoring'
  ]);
})();