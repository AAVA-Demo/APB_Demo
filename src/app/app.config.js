(function() {
'use strict';
angular.module('creditCardApp').config(['$stateProvider', '$urlRouterProvider', '$locationProvider', config]).constant('API_CONFIG', {baseUrl: '/api'}).constant('CATEGORY_CONFIG', {categories: ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous']});
function config($stateProvider, $urlRouterProvider, $locationProvider) {
$urlRouterProvider.otherwise('/dashboard');
$stateProvider.state('dashboard', {url: '/dashboard', templateUrl: 'src/app/dashboard/views/dashboard.html', controller: 'DashboardController', controllerAs: 'vm'}).state('cards', {url: '/cards', templateUrl: 'src/app/card-management/views/card-management.html', controller: 'CardManagementController', controllerAs: 'vm'}).state('analytics', {url: '/analytics', templateUrl: 'src/app/analytics/views/analytics.html', controller: 'AnalyticsController', controllerAs: 'vm'});
}
})();