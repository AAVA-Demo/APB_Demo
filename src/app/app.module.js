(function(){
'use strict';
angular.module('creditCardApp',['ngRoute'])
.config(['$routeProvider','$httpProvider',function($routeProvider,$httpProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/dashboard/dashboard.html',controller:'DashboardController'})
.when('/kpi-dashboard',{templateUrl:'src/app/dashboard/kpi-dashboard.html',controller:'KPIDashboardController'})
.when('/cards',{templateUrl:'src/app/cards/card-list.html',controller:'CardListController'})
.when('/card-management',{templateUrl:'src/app/cards/card-management.html',controller:'CardManagementController'})
.when('/analytics',{templateUrl:'src/app/analytics/analytics.html',controller:'AnalyticsController'})
.when('/insights',{templateUrl:'src/app/insights/insights.html',controller:'InsightsController'})
.otherwise({redirectTo:'/dashboard'});
$httpProvider.interceptors.push(['$q','$window',function($q,$window){
return{
request:function(config){
var token=$window.sessionStorage.getItem('authToken');
if(token){config.headers.Authorization='Bearer '+token;}
return config;
},
responseError:function(rejection){
if(rejection.status===401){$window.location.href='#/login';}
return $q.reject(rejection);
}
};
}]);
}])
.run(['$rootScope','AuthService',function($rootScope,AuthService){
$rootScope.$on('$routeChangeStart',function(event,next,current){
if(!AuthService.isAuthenticated()&&next.$$route&&next.$$route.originalPath!=='/login'){
event.preventDefault();
$window.location.href='#/login';
}
});
}]);
})();