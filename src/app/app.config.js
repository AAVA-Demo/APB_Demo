(function(){
'use strict';
angular.module('creditCardApp').config(['$routeProvider','$httpProvider',function($routeProvider,$httpProvider){
$httpProvider.interceptors.push('AuthInterceptor');
$routeProvider
.when('/dashboard',{templateUrl:'src/app/modules/dashboard/dashboard.html',controller:'DashboardController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/modules/analytics/analytics.html',controller:'AnalyticsController',controllerAs:'vm'})
.when('/transactions',{templateUrl:'src/app/modules/transactions/transactions.html',controller:'TransactionController',controllerAs:'vm'})
.when('/transactions/:id',{templateUrl:'src/app/modules/transactions/transaction-detail.html',controller:'TransactionController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
}]);
})();