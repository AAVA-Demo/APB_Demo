(function(){
'use strict';
angular.module('creditCardApp').config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$locationProvider.hashPrefix('!');
$routeProvider
.when('/dashboard',{templateUrl:'src/app/modules/dashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm',resolve:{auth:['AuthService',function(AuthService){return AuthService.validateSession();}]}})
.when('/analytics',{templateUrl:'src/app/modules/analytics/views/analytics-dashboard.html',controller:'AnalyticsController',controllerAs:'vm'})
.when('/transactions',{templateUrl:'src/app/modules/transactions/views/transaction-list.html',controller:'TransactionListController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
}]);
})();