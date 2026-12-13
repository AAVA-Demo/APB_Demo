(function() {
'use strict';
angular.module('creditCardApp', ['ui.router', 'ngAnimate', 'dashboard', 'cardManagement', 'analytics']).config(['$stateProvider', '$urlRouterProvider', '$locationProvider', function($stateProvider, $urlRouterProvider, $locationProvider) {
$urlRouterProvider.otherwise('/dashboard');
$stateProvider.state('dashboard', {
url: '/dashboard',
templateUrl: 'src/app/dashboard/views/dashboard.html',
controller: 'DashboardController',
controllerAs: 'vm'
}).state('cards', {
url: '/cards',
templateUrl: 'src/app/cardManagement/views/card-management.html',
controller: 'CardManagementController',
controllerAs: 'vm'
}).state('analytics', {
url: '/analytics',
templateUrl: 'src/app/analytics/views/analytics.html',
controller: 'AnalyticsController',
controllerAs: 'vm'
});
}]).constant('API_CONFIG', {
baseUrl: 'https://api.creditcard.demo/v1',
timeout: 10000
}).run(['authService', '$state', function(authService, $state) {
authService.validateSession().catch(function() {
console.warn('Session validation failed');
});
}]);
})();