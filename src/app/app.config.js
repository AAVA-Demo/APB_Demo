(function(){
'use strict';
angular.module('creditCardApp').config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/dashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm'})
.when('/portfolio',{templateUrl:'src/app/portfolio/views/portfolio.html',controller:'PortfolioController',controllerAs:'vm'})
.when('/portfolio/:cardId',{templateUrl:'src/app/portfolio/views/card-detail.html',controller:'PortfolioController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/views/analytics.html',controller:'AnalyticsController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
$locationProvider.hashPrefix('!');
}]).constant('API_CONFIG',{baseUrl:'/api',endpoints:{creditCards:'/creditcards',transactions:'/transactions',userCards:'/users/:userId/cards',cardAnalytics:'/cards/:cardId/analytics'}});
})();