(function(){
'use strict';
angular.module('creditCardApp').config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/dashboard/views/dashboard.html',controller:'dashboardController',controllerAs:'vm'})
.when('/trends',{templateUrl:'src/app/trends/views/spend-trends.html',controller:'spendTrendsController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/views/category-spending.html',controller:'categorySpendingController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
$locationProvider.hashPrefix('!');
}]);
})();