(function(){
'use strict';
angular.module('creditCardApp').constant('API_CONFIG',{baseUrl:'https://api.creditcard.demo/v1',timeout:30000}).constant('AUTH_CONFIG',{ssoUrl:'https://sso.creditcard.demo',tokenKey:'cc_auth_token'}).config(['$stateProvider','$urlRouterProvider','$locationProvider',function($stateProvider,$urlRouterProvider,$locationProvider){
$urlRouterProvider.otherwise('/dashboard');
$stateProvider.state('dashboard',{url:'/dashboard',templateUrl:'src/app/dashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm'}).state('cards',{url:'/cards',templateUrl:'src/app/management/views/card-list.html',controller:'CardListController',controllerAs:'vm'}).state('cardDetail',{url:'/cards/:cardId',templateUrl:'src/app/management/views/card-detail.html',controller:'CardDetailController',controllerAs:'vm'}).state('analytics',{url:'/analytics',templateUrl:'src/app/analytics/views/analytics.html',controller:'AnalyticsController',controllerAs:'vm'});
$locationProvider.hashPrefix('!');
}]);
})();