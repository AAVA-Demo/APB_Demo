(function(){
'use strict';
angular.module('creditCardApp',['ngRoute','dashboard.module','cardManagement.module','multiCard.module','analytics.module','spendingInsights.module'])
.config(['$routeProvider','$httpProvider',function($routeProvider,$httpProvider){
$httpProvider.interceptors.push('httpInterceptor');
$routeProvider
.when('/dashboard',{templateUrl:'src/app/dashboard/views/dashboard.html',controller:'dashboardController'})
.when('/cards',{templateUrl:'src/app/card-management/views/card-management.html',controller:'cardManagementController'})
.when('/multi-cards',{templateUrl:'src/app/multi-card/views/multi-card-view.html',controller:'multiCardController'})
.when('/analytics',{templateUrl:'src/app/analytics/views/analytics-dashboard.html',controller:'analyticsController'})
.when('/insights',{templateUrl:'src/app/insights/views/insights-dashboard.html',controller:'insightsController'})
.otherwise({redirectTo:'/dashboard'});
}]);
})();