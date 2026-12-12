(function(){
'use strict';
angular.module('creditCardApp',['ngRoute','dashboardModule','transactionsModule','analyticsModule'])
.config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/dashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm'})
.when('/transactions',{templateUrl:'src/app/transactions/views/transactionList.html',controller:'TransactionController',controllerAs:'vm'})
.when('/transactions/:id',{templateUrl:'src/app/transactions/views/transactionDetail.html',controller:'TransactionController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/views/analytics.html',controller:'AnalyticsController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
}]);
})();