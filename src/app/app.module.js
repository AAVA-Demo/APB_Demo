(function(){
'use strict';
angular.module('creditCardApp',['ngRoute','dashboard','transaction','analytics']).config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider.when('/dashboard',{templateUrl:'src/app/modules/dashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm'}).when('/transactions',{templateUrl:'src/app/modules/transaction/views/transaction-list.html',controller:'TransactionController',controllerAs:'vm'}).when('/transactions/:transactionId',{templateUrl:'src/app/modules/transaction/views/transaction-detail.html',controller:'TransactionController',controllerAs:'vm'}).when('/analytics',{templateUrl:'src/app/modules/analytics/views/analytics.html',controller:'AnalyticsController',controllerAs:'vm'}).otherwise({redirectTo:'/dashboard'});
$locationProvider.hashPrefix('!');
}]);
})();