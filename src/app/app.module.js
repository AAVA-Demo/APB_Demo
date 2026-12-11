(function(){
'use strict';
angular.module('creditCardApp',['ui.router','app.dashboard','app.cardManagement','app.analytics'])
.config(['$stateProvider','$urlRouterProvider','$httpProvider',function($stateProvider,$urlRouterProvider,$httpProvider){
$httpProvider.interceptors.push('AuthInterceptor');
$urlRouterProvider.otherwise('/dashboard');
$stateProvider
.state('dashboard',{url:'/dashboard',templateUrl:'src/app/dashboard/dashboard.html',controller:'DashboardController',controllerAs:'vm'})
.state('cards',{url:'/cards',templateUrl:'src/app/card-management/card-list.html',controller:'CardManagementController',controllerAs:'vm'})
.state('cardDetail',{url:'/cards/:cardId',templateUrl:'src/app/card-management/card-detail.html',controller:'CardDetailController',controllerAs:'vm',resolve:{cardData:['CardService','$stateParams',function(CardService,$stateParams){return CardService.getCardDetails($stateParams.cardId);}]}})
.state('analytics',{url:'/analytics',templateUrl:'src/app/analytics/analytics.html',controller:'AnalyticsController',controllerAs:'vm'});
}]);
})();