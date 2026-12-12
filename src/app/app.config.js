(function(){
'use strict';
angular.module('creditCardApp').config(['$routeProvider','$httpProvider',function($routeProvider,$httpProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/dashboard/dashboard.html',controller:'DashboardController',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/cardManagement/cardManagement.html',controller:'CardManagementController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/analytics.html',controller:'AnalyticsController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
$httpProvider.interceptors.push('AuthInterceptor');
}]).factory('AuthInterceptor',['AuthService',function(AuthService){
return{
request:function(config){
var token=AuthService.getToken();
if(token){config.headers.Authorization='Bearer '+token;}
return config;
},
responseError:function(response){
if(response.status===401){AuthService.logout();}
return Promise.reject(response);
}
};
}]);