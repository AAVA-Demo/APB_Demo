(function(){
'use strict';
angular.module('creditCardApp',['ngRoute']).config(['$routeProvider',function($routeProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/dashboard/dashboard.html',controller:'DashboardController',controllerAs:'vm'})
.when('/transactions',{templateUrl:'src/app/transactions/transaction-list.html',controller:'TransactionController',controllerAs:'vm'})
.when('/transactions/:id',{templateUrl:'src/app/transactions/transaction-detail.html',controller:'TransactionDetailController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/analytics-dashboard.html',controller:'AnalyticsController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
}]);
})();