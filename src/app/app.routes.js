(function(){
'use strict';
angular.module('creditCardApp').config(['$routeProvider','$locationProvider',function($routeProvider,$locationProvider){
$routeProvider
.when('/',{templateUrl:'src/app/dashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm'})
.when('/trends',{templateUrl:'src/app/trend-analytics/views/trend-analytics.html',controller:'TrendAnalyticsController',controllerAs:'vm'})
.when('/categories',{templateUrl:'src/app/category-analytics/views/category-analytics.html',controller:'CategoryAnalyticsController',controllerAs:'vm'})
.otherwise({redirectTo:'/'});
}]);
})();