(function(){
'use strict';
angular.module('creditCardApp',['ngRoute','dashboardModule','transactionsModule','analyticsModule','commonModule'])
.config(['$routeProvider','$httpProvider',function($routeProvider,$httpProvider){
$httpProvider.interceptors.push('authInterceptor');
$routeProvider
.when('/dashboard',{templateUrl:'src/app/dashboard/views/dashboard.html',controller:'dashboardController'})
.when('/transactions',{templateUrl:'src/app/transactions/views/transaction-list.html',controller:'transactionListController'})
.when('/transactions/:id',{templateUrl:'src/app/transactions/views/transaction-detail.html',controller:'transactionDetailController'})
.when('/analytics',{templateUrl:'src/app/analytics/views/analytics.html',controller:'analyticsController'})
.otherwise({redirectTo:'/dashboard'});
}]);
angular.module('commonModule',[]);
})();