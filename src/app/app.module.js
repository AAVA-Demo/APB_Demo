(function(){
'use strict';
angular.module('creditCardApp',['ui.router','ngAnimate','ngResource','dashboard','cardManagement','analytics'])
.config(['$stateProvider','$urlRouterProvider','$httpProvider',function($stateProvider,$urlRouterProvider,$httpProvider){
$httpProvider.interceptors.push('httpInterceptorService');
$urlRouterProvider.otherwise('/dashboard');
$stateProvider
.state('dashboard',{url:'/dashboard',template:'<div ng-include="\'src/app/modules/dashboard/views/dashboard.html\'"></div>',controller:'DashboardController',controllerAs:'vm'})
.state('cards',{url:'/cards',template:'<div ng-include="\'src/app/modules/card-management/views/card-management.html\'"></div>',controller:'CardManagementController',controllerAs:'vm'})
.state('analytics',{url:'/analytics',template:'<div ng-include="\'src/app/modules/analytics/views/analytics-dashboard.html\'"></div>',controller:'AnalyticsController',controllerAs:'vm'});
}])
.constant('API_CONFIG',{baseUrl:'https://api.creditcard.demo/v1',timeout:5000});
})();