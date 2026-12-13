(function(){
'use strict';
angular.module('creditCardApp',['ngRoute','ngResource'])
.config(['$routeProvider','$httpProvider',function($routeProvider,$httpProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/dashboard/dashboard.html',controller:'dashboardController',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/cards/cards.html',controller:'cardController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/analytics.html',controller:'analyticsController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
$httpProvider.interceptors.push('authInterceptor');
}])
.factory('authInterceptor',['$window','$q',function($window,$q){
return{
request:function(config){
var token=$window.sessionStorage.getItem('authToken');
if(token){
config.headers.Authorization='Bearer '+token;
}
return config;
},
responseError:function(rejection){
if(rejection.status===401||rejection.status===403){
$window.location.href='#/login';
}
return $q.reject(rejection);
}
};
}])
.run(['$rootScope',function($rootScope){
$rootScope.appName='Credit Card Dashboard';
}]);
})();