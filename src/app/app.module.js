(function(){
'use strict';
angular.module('creditCardApp',['ngRoute','ngResource'])
.config(['$routeProvider','$httpProvider',function($routeProvider,$httpProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/dashboard/dashboard.view.html',controller:'DashboardController',controllerAs:'vm'})
.when('/transactions',{templateUrl:'src/app/transactions/transaction-list.view.html',controller:'TransactionController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/analytics.view.html',controller:'AnalyticsController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
$httpProvider.interceptors.push('AuthInterceptor');
}])
.factory('AuthInterceptor',['$window','$q',function($window,$q){
return{
request:function(config){
var token=$window.sessionStorage.getItem('authToken');
if(token){
config.headers.Authorization='Bearer '+token;
}
return config;
},
responseError:function(rejection){
if(rejection.status===401){
$window.location.href='#/login';
}
return $q.reject(rejection);
}
};
}]);
})();