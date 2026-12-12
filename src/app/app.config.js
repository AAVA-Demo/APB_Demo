(function(){
'use strict';
angular.module('creditCardApp').config(['$routeProvider',function($routeProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/dashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/views/analytics-dashboard.html',controller:'AnalyticsDashboardController',controllerAs:'vm'})
.when('/category-analysis',{templateUrl:'src/app/category-analysis/views/category-analysis.html',controller:'CategoryAnalysisController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
}]);
})();