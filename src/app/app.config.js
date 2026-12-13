(function(){
'use strict';
angular.module('creditCardApp').config(['$routeProvider',function($routeProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/dashboard/dashboard.html',controller:'DashboardController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/analytics.html',controller:'AnalyticsController',controllerAs:'vm'})
.when('/transactions',{templateUrl:'src/app/transactions/transaction.html',controller:'TransactionController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
}]).constant('API_CONFIG',{baseUrl:'/api',endpoints:{creditcards:'/creditcards',transactions:'/transactions',cards:'/cards'}});
})();