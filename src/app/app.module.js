(function(){
'use strict';
angular.module('creditCardApp',['ngRoute','ngResource','creditCard.dashboard','creditCard.management','transaction.analytics']).config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider.when('/dashboard',{templateUrl:'src/app/dashboard/dashboard.html',controller:'DashboardController',controllerAs:'vm'}).when('/cards',{templateUrl:'src/app/credit-card/card-list.html',controller:'CardManagementController',controllerAs:'vm'}).when('/cards/:cardId',{templateUrl:'src/app/credit-card/card-detail.html',controller:'CardManagementController',controllerAs:'vm'}).when('/analytics',{templateUrl:'src/app/transaction-analytics/category-insights.html',controller:'TransactionAnalyticsController',controllerAs:'vm'}).when('/transactions',{templateUrl:'src/app/transaction-analytics/transaction-list.html',controller:'TransactionAnalyticsController',controllerAs:'vm'}).otherwise({redirectTo:'/dashboard'});
$locationProvider.hashPrefix('');
}]);
})();