(function(){
'use strict';
angular.module('creditCardApp',['ngRoute','app.dashboard','app.cards','app.analytics'])
.config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/dashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/cards/views/card-list.html',controller:'CardManagementController',controllerAs:'vm'})
.when('/cards/:cardId',{templateUrl:'src/app/cards/views/card-detail.html',controller:'CardManagementController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/views/analytics-dashboard.html',controller:'AnalyticsController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
}])
.run(['AuthService',function(AuthService){
AuthService.validateSession();
}]);
})();