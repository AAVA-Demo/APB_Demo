(function(){
'use strict';
angular.module('creditCardApp',['ngRoute'])
.config(['$routeProvider','$httpProvider',function($routeProvider,$httpProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/dashboard/financial-dashboard.html',controller:'FinancialDashboardController',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/cards/card-management.html',controller:'CardManagementController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/analytics.html',controller:'AnalyticsController',controllerAs:'vm'})
.when('/insights',{templateUrl:'src/app/insights/insights.html',controller:'InsightsController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
$httpProvider.interceptors.push('AuthInterceptor');
}])
.factory('AuthInterceptor',['$q','$window',function($q,$window){
return{
request:function(config){
const token=$window.sessionStorage.getItem('authToken');
if(token){
config.headers.Authorization='Bearer '+token;
}
return config;
},
responseError:function(rejection){
if(rejection.status===401){
$window.sessionStorage.removeItem('authToken');
$window.location.href='#/login';
}
return $q.reject(rejection);
}
};
}]);
})();