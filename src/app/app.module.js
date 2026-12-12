(function(){
'use strict';
angular.module('creditCardApp',['ngRoute']).config(['$routeProvider',function($routeProvider){
$routeProvider
.when('/',{templateUrl:'src/app/dashboard/dashboard.html',controller:'DashboardController',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/cards/card-management.html',controller:'CardManagementController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/analytics/analytics.html',controller:'AnalyticsController',controllerAs:'vm'})
.when('/multi-card',{templateUrl:'src/app/multi-card/multi-card.html',controller:'MultiCardController',controllerAs:'vm'})
.when('/category-analytics',{templateUrl:'src/app/category-analytics/category-analytics.html',controller:'CategoryAnalyticsController',controllerAs:'vm'})
.otherwise({redirectTo:'/'});
}]).run(['$rootScope','AuthService',function($rootScope,AuthService){
$rootScope.$on('$routeChangeStart',function(){
AuthService.validateSession();
});
}]);
})();