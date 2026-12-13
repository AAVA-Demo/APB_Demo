(function(){
'use strict';
angular.module('creditCardApp',['ngRoute','ngResource','ngAnimate','chart.js','app.dashboard','app.multicard','app.analytics']).config(['$routeProvider','$httpProvider',function($routeProvider,$httpProvider){
$routeProvider.when('/dashboard',{templateUrl:'src/app/modules/dashboard/dashboard.html',controller:'DashboardController',controllerAs:'vm'}).when('/multicard',{templateUrl:'src/app/modules/multicard/multicard.html',controller:'MultiCardController',controllerAs:'vm'}).when('/analytics',{templateUrl:'src/app/modules/analytics/analytics.html',controller:'AnalyticsController',controllerAs:'vm'}).otherwise({redirectTo:'/dashboard'});
$httpProvider.interceptors.push('HttpInterceptor');
}]).factory('HttpInterceptor',['$q','$window',function($q,$window){
return{request:function(config){
var token=$window.localStorage.getItem('authToken');
if(token){config.headers.Authorization='Bearer '+token;}
return config;},responseError:function(rejection){
if(rejection.status===401){$window.location.href='#!/login';}
return $q.reject(rejection);}};
}]).run(['$rootScope',function($rootScope){
$rootScope.loading=false;
$rootScope.$on('$routeChangeStart',function(){$rootScope.loading=true;});
$rootScope.$on('$routeChangeSuccess',function(){$rootScope.loading=false;});
$rootScope.$on('$routeChangeError',function(){$rootScope.loading=false;});
}]);
})();