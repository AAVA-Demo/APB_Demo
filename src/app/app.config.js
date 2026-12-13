(function(){
'use strict';
angular.module('creditCardApp').config(['$stateProvider','$urlRouterProvider','$httpProvider',function($stateProvider,$urlRouterProvider,$httpProvider){
$httpProvider.interceptors.push('httpInterceptorService');
$urlRouterProvider.otherwise('/dashboard');
$stateProvider.state('dashboard',{url:'/dashboard',templateUrl:'src/app/dashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm'}).state('portfolio',{url:'/portfolio',templateUrl:'src/app/portfolio/views/portfolio-dashboard.html',controller:'PortfolioController',controllerAs:'vm'}).state('cards',{url:'/cards',templateUrl:'src/app/cards/views/card-list.html',controller:'CardListController',controllerAs:'vm'}).state('cardDetail',{url:'/cards/:cardId',templateUrl:'src/app/cards/views/card-detail.html',controller:'CardNavigationController',controllerAs:'vm'}).state('analytics',{url:'/analytics',templateUrl:'src/app/analytics/views/analytics.html',controller:'AnalyticsController',controllerAs:'vm'}).state('trends',{url:'/trends',templateUrl:'src/app/trends/views/trends.html',controller:'TrendsController',controllerAs:'vm'}).state('categoryAnalytics',{url:'/category-analytics',templateUrl:'src/app/category-analytics/views/category-analytics.html',controller:'CategoryAnalyticsController',controllerAs:'vm'});
}]);
})();