(function(){
'use strict';
angular.module('creditCardApp',['ngRoute','ccDashboardModule','multiCardModule','analyticsModule','spendingInsightsModule','financialSummaryModule','cardManagementModule']).config(['$routeProvider','$httpProvider',function($routeProvider,$httpProvider){
$routeProvider.when('/dashboard',{templateUrl:'src/app/modules/dashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm'}).when('/multi-card',{templateUrl:'src/app/modules/multi-card/views/card-portfolio.html',controller:'MultiCardController',controllerAs:'vm'}).when('/analytics',{templateUrl:'src/app/modules/analytics/views/analytics.html',controller:'AnalyticsController',controllerAs:'vm'}).when('/insights',{templateUrl:'src/app/modules/insights/views/insights.html',controller:'InsightsController',controllerAs:'vm'}).when('/financial-summary',{templateUrl:'src/app/modules/financial-summary/views/financial-summary.html',controller:'FinancialSummaryController',controllerAs:'vm'}).when('/card-management',{templateUrl:'src/app/modules/card-management/views/card-management.html',controller:'CardManagementController',controllerAs:'vm'}).otherwise({redirectTo:'/dashboard'});
$httpProvider.interceptors.push(['$q','$window','$location',function($q,$window,$location){
return{request:function(config){
var token=$window.sessionStorage.getItem('authToken');
if(token){config.headers.Authorization='Bearer '+token;}
return config;},responseError:function(rejection){
if(rejection.status===401){$location.path('/login');}
return $q.reject(rejection);}};}]);
}]);
})();