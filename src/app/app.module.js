(function(){
'use strict';
angular.module('creditCardApp',['ngRoute','creditCardApp.shared','creditCardApp.dashboard','creditCardApp.analytics','creditCardApp.cardAnalysis']).config(['$routeProvider',function($routeProvider){
$routeProvider.when('/dashboard',{templateUrl:'src/app/dashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm'}).when('/analytics',{templateUrl:'src/app/analytics/views/analytics.html',controller:'AnalyticsController',controllerAs:'vm'}).when('/card-analysis',{templateUrl:'src/app/cardAnalysis/views/card-analysis.html',controller:'CardAnalysisController',controllerAs:'vm'}).when('/card-analysis/:cardId',{templateUrl:'src/app/cardAnalysis/views/card-analysis.html',controller:'CardAnalysisController',controllerAs:'vm'}).otherwise({redirectTo:'/dashboard'});
}]);
angular.module('creditCardApp.shared',[]);
})();