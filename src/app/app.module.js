(function(){
'use strict';
angular.module('creditCardApp',['ui.router','dashboardModule','cardManagementModule','analyticsModule'])
.config(['$stateProvider','$urlRouterProvider','$httpProvider',function($stateProvider,$urlRouterProvider,$httpProvider){
$httpProvider.interceptors.push('AuthInterceptor');
$urlRouterProvider.otherwise('/dashboard');
$stateProvider
.state('dashboard',{url:'/dashboard',templateUrl:'src/app/modules/dashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm'})
.state('cards',{url:'/cards',templateUrl:'src/app/modules/card-management/views/card-management.html',controller:'CardManagementController',controllerAs:'vm'})
.state('cardDetail',{url:'/cards/:cardId',templateUrl:'src/app/modules/card-management/views/card-detail.html',controller:'CardManagementController',controllerAs:'vm'})
.state('analytics',{url:'/analytics',templateUrl:'src/app/modules/analytics/views/analytics.html',controller:'AnalyticsController',controllerAs:'vm'});
}])
.run(['AuthService',function(AuthService){
AuthService.init();
}]);
})();