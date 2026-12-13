(function(){
'use strict';
angular.module('creditCardApp',['ngRoute','dashboard.module','cardManagement.module','analytics.module']).config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider.when('/dashboard',{templateUrl:'src/app/modules/dashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm'}).when('/cards',{templateUrl:'src/app/modules/cardManagement/views/cardManagement.html',controller:'CardManagementController',controllerAs:'vm'}).when('/analytics',{templateUrl:'src/app/modules/analytics/views/analytics.html',controller:'AnalyticsController',controllerAs:'vm'}).otherwise({redirectTo:'/dashboard'});
$locationProvider.hashPrefix('!');
}]).run(['$rootScope','NotificationService',function($rootScope,NotificationService){
$rootScope.$on('$routeChangeError',function(event,current,previous,rejection){
NotificationService.error('Failed to load page');
});
}]);
})();