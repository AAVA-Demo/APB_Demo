(function(){
'use strict';
angular.module('creditCardApp').config(['$routeProvider',function($routeProvider){
$routeProvider
.when('/',{redirectTo:'/dashboard'})
.when('/dashboard',{templateUrl:'src/app/dashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/credit-card/views/card-management.html',controller:'CardManagementController',controllerAs:'vm'})
.when('/cards/:cardId',{templateUrl:'src/app/credit-card/views/card-detail.html',controller:'CardManagementController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/views/analytics-dashboard.html',controller:'AnalyticsController',controllerAs:'vm'})
.otherwise({redirectTo:'/'});
}]);
})();