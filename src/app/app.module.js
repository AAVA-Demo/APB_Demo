(function(){
'use strict';
angular.module('creditCardApp',['ngRoute','creditCard.dashboard','creditCard.multiCard','creditCard.analytics']).config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider.when('/dashboard',{templateUrl:'src/app/modules/dashboard/dashboard.html',controller:'DashboardController',controllerAs:'vm'}).when('/multi-card',{templateUrl:'src/app/modules/multi-card/multi-card.html',controller:'MultiCardController',controllerAs:'vm'}).when('/analytics',{templateUrl:'src/app/modules/analytics/analytics.html',controller:'AnalyticsController',controllerAs:'vm'}).otherwise({redirectTo:'/dashboard'});
}]).run(['$rootScope','AuthService',function($rootScope,AuthService){
$rootScope.$on('$routeChangeStart',function(event,next,current){
if(!AuthService.isAuthenticated()){
AuthService.authenticate();
}
});
}]);
})();