(function(){
'use strict';
angular.module('creditCardApp').config(['$stateProvider','$urlRouterProvider',function($stateProvider,$urlRouterProvider){
$urlRouterProvider.otherwise('/dashboard');
$stateProvider.state('dashboard',{url:'/dashboard',templateUrl:'src/app/modules/dashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm'}).state('dashboardKpi',{url:'/dashboard-kpi',templateUrl:'src/app/modules/dashboard-kpi/views/dashboard-kpi.html',controller:'DashboardKpiController',controllerAs:'vm'}).state('cards',{url:'/cards',templateUrl:'src/app/modules/card-management/views/card-management.html',controller:'CardManagementController',controllerAs:'vm'}).state('cardTracking',{url:'/card-tracking',templateUrl:'src/app/modules/card-tracking/views/card-tracking.html',controller:'CardTrackingController',controllerAs:'vm'}).state('analytics',{url:'/analytics',templateUrl:'src/app/modules/analytics/views/analytics.html',controller:'AnalyticsController',controllerAs:'vm'}).state('spendingAnalytics',{url:'/spending-analytics',templateUrl:'src/app/modules/spending-analytics/views/spending-analytics.html',controller:'SpendingAnalyticsController',controllerAs:'vm'});
}]).run(['$rootScope','AuthService',function($rootScope,AuthService){
$rootScope.$on('$stateChangeStart',function(event,toState){
if(!AuthService.isAuthenticated()&&toState.name!=='login'){
event.preventDefault();
AuthService.authenticate();
}
});
}]);
})();