(function(){
'use strict';
angular.module('creditCardApp',['ngRoute','dashboardModule','cardsModule','analyticsModule'])
.config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider
.when('/',{redirectTo:'/dashboard'})
.when('/dashboard',{templateUrl:'src/app/dashboard/dashboard.html',controller:'DashboardController',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/cards/card-list.html',controller:'CardsController',controllerAs:'vm'})
.when('/card/:cardId',{templateUrl:'src/app/cards/card-detail.html',controller:'CardDetailController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/analytics.html',controller:'AnalyticsController',controllerAs:'vm'})
.otherwise({redirectTo:'/'});
}]);
})();