(function(){
'use strict';
angular.module('creditCardApp',['ngRoute','dashboardModule','cardManagementModule','analyticsModule'])
.config(['$routeProvider','$httpProvider',function($routeProvider,$httpProvider){
$httpProvider.interceptors.push('authInterceptor');
$routeProvider
.when('/dashboard',{templateUrl:'src/app/dashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm'})
.when('/card-management',{templateUrl:'src/app/card-management/views/card-list.html',controller:'CardManagementController',controllerAs:'vm'})
.when('/card-details/:cardId',{templateUrl:'src/app/card-management/views/card-details.html',controller:'CardDetailsController',controllerAs:'vm'})
.when('/card-comparison',{templateUrl:'src/app/card-management/views/card-comparison.html',controller:'CardManagementController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/views/analytics-dashboard.html',controller:'AnalyticsController',controllerAs:'vm'})
.when('/analytics/category/:category',{templateUrl:'src/app/analytics/views/category-details.html',controller:'AnalyticsController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
}]);
})();