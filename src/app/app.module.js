(function(){
'use strict';
angular.module('creditCardApp',['ngRoute']).config(['$routeProvider',function($routeProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/dashboard/dashboardView.html',controller:'dashboardController',controllerAs:'vm'})
.when('/transactions',{templateUrl:'src/app/transactions/transactionListView.html',controller:'transactionController',controllerAs:'vm'})
.when('/transactions/:id',{templateUrl:'src/app/transactions/transactionDetailView.html',controller:'transactionController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/analyticsView.html',controller:'spendingAnalyticsController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
}]);
})();