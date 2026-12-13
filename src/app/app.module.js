(function(){
'use strict';
angular.module('creditCardApp',['ngRoute','dashboard.module','cardManagement.module','spendingAnalytics.module']).config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider.when('/dashboard',{templateUrl:'src/app/dashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm'}).when('/cards',{templateUrl:'src/app/card-management/views/card-list.html',controller:'CardManagementController',controllerAs:'vm'}).when('/cards/:cardId',{templateUrl:'src/app/card-management/views/card-details.html',controller:'CardDetailsController',controllerAs:'vm'}).when('/analytics',{templateUrl:'src/app/spending-analytics/views/analytics.html',controller:'AnalyticsController',controllerAs:'vm'}).otherwise({redirectTo:'/dashboard'});
$locationProvider.hashPrefix('');
}]).run(['AuthService',function(AuthService){
AuthService.initSession();
}]);
})();