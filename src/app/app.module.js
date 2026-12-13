(function(){
'use strict';
angular.module('creditCardApp',['ui.router','chart.js','dashboardModule','creditCardModule','analyticsModule'])
.config(['$stateProvider','$urlRouterProvider','$locationProvider',function($stateProvider,$urlRouterProvider,$locationProvider){
$urlRouterProvider.otherwise('/dashboard');
$stateProvider
.state('dashboard',{url:'/dashboard',templateUrl:'src/app/dashboard/dashboard.view.html',controller:'DashboardController',controllerAs:'vm'})
.state('cards',{url:'/cards',templateUrl:'src/app/creditCard/card-list.view.html',controller:'CardListController',controllerAs:'vm',resolve:{cards:['CardManagementService',function(CardManagementService){return CardManagementService.getAllCards();}]}})
.state('cardDetail',{url:'/cards/:id',templateUrl:'src/app/creditCard/card-detail.view.html',controller:'CardDetailController',controllerAs:'vm',resolve:{card:['CardManagementService','$stateParams',function(CardManagementService,$stateParams){return CardManagementService.getCardById($stateParams.id);}]}})
.state('analytics',{url:'/analytics',templateUrl:'src/app/analytics/analytics-dashboard.view.html',controller:'AnalyticsController',controllerAs:'vm'});
}]);
})();