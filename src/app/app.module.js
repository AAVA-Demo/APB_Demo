(function(){
'use strict';
angular.module('creditCardApp',['ui.router','dashboardModule','cardsModule','analyticsModule'])
.config(['$stateProvider','$urlRouterProvider',function($stateProvider,$urlRouterProvider){
$urlRouterProvider.otherwise('/dashboard');
$stateProvider
.state('dashboard',{url:'/dashboard',templateUrl:'src/app/dashboard/views/dashboard.html',controller:'dashboardController',controllerAs:'vm'})
.state('cards',{url:'/cards',templateUrl:'src/app/cards/views/cardList.html',controller:'cardManagementController',controllerAs:'vm'})
.state('cardDetail',{url:'/cards/:cardId',templateUrl:'src/app/cards/views/cardDetail.html',controller:'cardManagementController',controllerAs:'vm'})
.state('analytics',{url:'/analytics',templateUrl:'src/app/analytics/views/analytics.html',controller:'analyticsController',controllerAs:'vm'});
}]);
})();