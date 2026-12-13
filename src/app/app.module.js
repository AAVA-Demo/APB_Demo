(function(){
'use strict';
angular.module('creditCardApp',['ngRoute','ngResource','ngAnimate','chart.js','creditCardDashboardModule','dashboardOverviewModule','multiCardModule','cardMonitoringModule','analyticsModule','spendingInsightsModule'])
.config(['$routeProvider','$httpProvider',function($routeProvider,$httpProvider){
$httpProvider.interceptors.push('AuthInterceptor');
$routeProvider
.when('/',{redirectTo:'/dashboard'})
.when('/dashboard',{templateUrl:'src/app/dashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm'})
.when('/kpi-overview',{templateUrl:'src/app/dashboard/views/kpi-overview.html',controller:'KpiOverviewController',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/cards/views/card-list.html',controller:'CardListController',controllerAs:'vm'})
.when('/cards/:cardId',{templateUrl:'src/app/cards/views/card-detail.html',controller:'CardDetailController',controllerAs:'vm'})
.when('/cards/compare',{templateUrl:'src/app/cards/views/card-compare.html',controller:'CardCompareController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/views/analytics.html',controller:'AnalyticsController',controllerAs:'vm'})
.when('/insights',{templateUrl:'src/app/insights/views/insights.html',controller:'InsightsController',controllerAs:'vm'})
.otherwise({redirectTo:'/'});
}]);
})();