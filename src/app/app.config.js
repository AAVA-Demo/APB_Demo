(function(){
'use strict';
angular.module('creditCardApp').config(['$routeProvider',function($routeProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/dashboard/dashboard.view.html',controller:'DashboardController',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/cards/card-list.view.html',controller:'CardListController',controllerAs:'vm'})
.when('/cards/:cardId',{templateUrl:'src/app/cards/card-detail.view.html',controller:'CardDetailController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/analytics.view.html',controller:'AnalyticsController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
}]);
})();