(function(){
'use strict';
angular.module('creditCardApp').config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/dashboard/dashboardKpi.html',controller:'DashboardKpiController',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/creditCard/cardManagement.html',controller:'CardManagementController',controllerAs:'vm'})
.when('/transactions',{templateUrl:'src/app/transaction/transactionList.html',controller:'TransactionController',controllerAs:'vm'})
.when('/transactions/:transactionId',{templateUrl:'src/app/transaction/transactionDetail.html',controller:'TransactionController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/categoryInsights.html',controller:'CategoryInsightsController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
}]);
})();