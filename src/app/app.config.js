(function() {
'use strict';
angular.module('creditCardApp')
.config(['$routeProvider', '$httpProvider', function($routeProvider, $httpProvider) {
$routeProvider
.when('/dashboard', {
templateUrl: 'src/app/dashboard/views/dashboard.html',
controller: 'DashboardController',
controllerAs: 'vm'
})
.when('/transactions', {
templateUrl: 'src/app/transaction-management/views/transaction-list.html',
controller: 'TransactionController',
controllerAs: 'vm'
})
.when('/card-analysis', {
templateUrl: 'src/app/transaction-management/views/card-analysis.html',
controller: 'TransactionController',
controllerAs: 'vm'
})
.when('/analytics', {
templateUrl: 'src/app/spending-analytics/views/spending-analytics.html',
controller: 'SpendingAnalyticsController',
controllerAs: 'vm'
})
.otherwise({
redirectTo: '/dashboard'
});
$httpProvider.interceptors.push('AuthInterceptor');
}]);
})();