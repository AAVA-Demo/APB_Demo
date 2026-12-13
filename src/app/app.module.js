(function(){
'use strict';
angular.module('creditCardApp',['ngRoute','chart.js'])
.config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/dashboard/dashboard.view.html',controller:'DashboardController',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/card-management/card-management.view.html',controller:'CardManagementController',controllerAs:'vm',resolve:{auth:['AuthService','$q','$location',function(AuthService,$q,$location){if(!AuthService.isAuthenticated()){$location.path('/dashboard');return $q.reject('Not authenticated');}return $q.resolve();}]}})
.when('/analytics',{templateUrl:'src/app/analytics/analytics.view.html',controller:'AnalyticsController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
}])
.constant('API_CONFIG',{baseUrl:'https://api.creditcard.demo',endpoints:{cards:'/api/cards',transactions:'/api/transactions',issuers:'/api/issuers'},timeout:5000})
.factory('httpInterceptor',['$q','$injector',function($q,$injector){
return{request:function(config){var AuthService=$injector.get('AuthService');var token=AuthService.getToken();if(token){config.headers.Authorization='Bearer '+token;}return config;},responseError:function(rejection){if(rejection.status===401){var $location=$injector.get('$location');$location.path('/dashboard');}return $q.reject(rejection);}};
}])
.config(['$httpProvider',function($httpProvider){$httpProvider.interceptors.push('httpInterceptor');}]);
})();