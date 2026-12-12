(function() {
'use strict';
angular.module('creditCardApp', ['ngRoute', 'ui.bootstrap', 'dashboard', 'transactions', 'analytics']).config(['$routeProvider', '$locationProvider', function($routeProvider, $locationProvider) {
$routeProvider
.when('/dashboard', {
templateUrl: 'src/app/dashboard/views/dashboard.html',
controller: 'dashboardController',
controllerAs: 'vm'
})
.when('/transactions', {
templateUrl: 'src/app/transactions/views/transactions.html',
controller: 'transactionController',
controllerAs: 'vm'
})
.when('/transactions/:transactionId', {
templateUrl: 'src/app/transactions/views/transaction-detail.html',
controller: 'transactionController',
controllerAs: 'vm'
})
.when('/analytics', {
templateUrl: 'src/app/analytics/views/analytics.html',
controller: 'analyticsController',
controllerAs: 'vm'
})
.otherwise({
redirectTo: '/dashboard'
});
}]);
})();