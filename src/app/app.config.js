(function() {
'use strict';
angular.module('creditCardApp').config(['$stateProvider', '$urlRouterProvider', '$locationProvider', function($stateProvider, $urlRouterProvider, $locationProvider) {
$urlRouterProvider.otherwise('/dashboard');
$stateProvider
.state('dashboard', {
url: '/dashboard',
template: '<div ng-include="\'src/app/dashboard/views/dashboard.html\'"></div>',
controller: 'DashboardController',
controllerAs: 'vm'
})
.state('cards', {
url: '/cards',
template: '<div ng-include="\'src/app/creditCard/views/card-list.html\'"></div>',
controller: 'CardManagementController',
controllerAs: 'vm'
})
.state('cardDetails', {
url: '/cards/:cardId',
template: '<div ng-include="\'src/app/creditCard/views/card-details.html\'"></div>',
controller: 'CardManagementController',
controllerAs: 'vm'
})
.state('analytics', {
url: '/analytics',
template: '<div ng-include="\'src/app/analytics/views/category-analysis.html\'"></div>',
controller: 'AnalyticsController',
controllerAs: 'vm'
})
.state('transactions', {
url: '/transactions',
template: '<div ng-include="\'src/app/analytics/views/transaction-list.html\'"></div>',
controller: 'AnalyticsController',
controllerAs: 'vm'
});
}]);
})();