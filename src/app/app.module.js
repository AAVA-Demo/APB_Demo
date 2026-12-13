(function(){
'use strict';
angular.module('creditCardApp',['ngRoute','ngResource','creditCard.dashboard','creditCard.cardManagement','creditCard.analytics']).config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider.when('/dashboard',{templateUrl:'src/app/dashboard/dashboard-kpi.html',controller:'DashboardKPIController',controllerAs:'vm'}).when('/cards',{templateUrl:'src/app/card-management/card-management.html',controller:'CardManagementController',controllerAs:'vm'}).when('/analytics',{templateUrl:'src/app/analytics/analytics-dashboard.html',controller:'AnalyticsController',controllerAs:'vm'}).otherwise({redirectTo:'/dashboard'});
}]).constant('API_ENDPOINTS',{cards:'/api/cards',transactions:'/api/transactions',userProfile:'/api/user/profile'}).run(['$rootScope','AuthService',function($rootScope,AuthService){
$rootScope.$on('$routeChangeStart',function(event,next,current){
if(!AuthService.isAuthenticated()){
AuthService.authenticate();
}
});
}]);
})();