(function(){
'use strict';
angular.module('creditCardApp').config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider
.when('/',{templateUrl:'src/app/dashboard/dashboard.view.html',controller:'DashboardController',controllerAs:'vm'})
.when('/main-dashboard',{templateUrl:'src/app/dashboard/main-dashboard.view.html',controller:'MainDashboardController',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/cards/card-list.view.html',controller:'CardListController',controllerAs:'vm'})
.when('/cards/:cardId',{templateUrl:'src/app/cards/card-details.view.html',controller:'CardDetailsController',controllerAs:'vm'})
.when('/multicard',{templateUrl:'src/app/cards/card-grid.view.html',controller:'MultiCardController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/analytics.view.html',controller:'AnalyticsController',controllerAs:'vm'})
.when('/insights',{templateUrl:'src/app/insights/insights.view.html',controller:'InsightsController',controllerAs:'vm'})
.otherwise({redirectTo:'/'});
}]);
})();