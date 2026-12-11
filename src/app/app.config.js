(function() {
'use strict';
angular.module('creditCardApp').config(['$routeProvider', '$httpProvider', function($routeProvider, $httpProvider) {
$httpProvider.interceptors.push('authInterceptor');
$routeProvider
.when('/dashboard', {
templateUrl: 'src/app/dashboard/views/dashboard.html',
controller: 'DashboardController',
controllerAs: 'vm'
})
.when('/transactions', {
templateUrl: 'src/app/transactions/views/transactions.html',
controller: 'TransactionController',
controllerAs: 'vm'
})
.when('/trends', {
templateUrl: 'src/app/analytics/views/trends.html',
controller: 'TrendController',
controllerAs: 'vm'
})
.otherwise({
redirectTo: '/dashboard'
});
}]);
})();