(function(){
'use strict';
angular.module('creditCardApp').config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/dashboard/dashboardOverview.html',controller:'DashboardController',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/creditCard/cardList.html',controller:'CardManagementController',controllerAs:'vm'})
.when('/cards/:cardId',{templateUrl:'src/app/creditCard/cardDetails.html',controller:'CardManagementController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/analyticsOverview.html',controller:'SpendingAnalyticsController',controllerAs:'vm'})
.when('/analytics/transactions',{templateUrl:'src/app/analytics/transactionList.html',controller:'SpendingAnalyticsController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
$locationProvider.hashPrefix('!');
}]);
})();