(function(){
'use strict';
angular.module('creditCardApp',['ngRoute','ngResource','dashboardModule','creditCardManagementModule','analyticsModule'])
.config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/dashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/card-management/views/card-list.html',controller:'CardListController',controllerAs:'vm'})
.when('/cards/:cardId',{templateUrl:'src/app/card-management/views/card-detail.html',controller:'CardDetailController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/views/analytics.html',controller:'AnalyticsController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
$locationProvider.hashPrefix('');
}])
.run(['$rootScope','AuthService',function($rootScope,AuthService){
if(!AuthService.isAuthenticated()){
AuthService.mockLogin();
}
}]);
})();