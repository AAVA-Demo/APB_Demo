(function() {
  'use strict';
  angular.module('creditCardApp', ['ngRoute', 'ngResource', 'creditCardDashboard', 'cardManagement', 'spendingAnalytics']);
  angular.module('creditCardDashboard', []);
  angular.module('cardManagement', []);
  angular.module('spendingAnalytics', []);
})();