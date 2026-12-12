(function(){
'use strict';
angular.module('creditCardApp').config(['$routeProvider','$httpProvider',function($routeProvider,$httpProvider){
$routeProvider.when('/dashboard',{templateUrl:'src/app/dashboard/dashboard-kpi.html',controller:'DashboardKpiController',controllerAs:'vm'}).when('/kpi-dashboard',{templateUrl:'src/app/dashboard/kpi-dashboard.html',controller:'KpiDashboardController',controllerAs:'vm'}).when('/cards',{templateUrl:'src/app/cardManagement/card-list.html',controller:'CardManagementController',controllerAs:'vm'}).when('/cards/:cardId',{templateUrl:'src/app/cardManagement/card-detail.html',controller:'CardManagementController',controllerAs:'vm'}).when('/cards/compare',{templateUrl:'src/app/cardManagement/card-comparison.html',controller:'MultiCardController',controllerAs:'vm'}).when('/analytics',{templateUrl:'src/app/analytics/analytics-dashboard.html',controller:'AnalyticsController',controllerAs:'vm'}).when('/transactions',{templateUrl:'src/app/transactionAnalytics/transaction-analytics.html',controller:'TransactionAnalyticsController',controllerAs:'vm'}).otherwise({redirectTo:'/dashboard'});
$httpProvider.interceptors.push('authInterceptor');
}]).factory('authInterceptor',['$q','$window',function($q,$window){
return{request:function(config){
var token=$window.localStorage.getItem('authToken');
if(token){config.headers.Authorization='Bearer '+token;}
return config;},responseError:function(rejection){
if(rejection.status===401){$window.location.href='#!/login';}
return $q.reject(rejection);}};
}]);
})();