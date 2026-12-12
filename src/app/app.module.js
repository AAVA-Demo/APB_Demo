(function(){
'use strict';
angular.module('creditCardApp',['ngRoute','ngResource','ngAnimate','chart.js','dashboardModule','creditCardModule','analyticsModule'])
.config(['$routeProvider','$httpProvider',function($routeProvider,$httpProvider){
$routeProvider
.when('/dashboard',{templateUrl:'src/app/modules/dashboard/views/dashboard.html',controller:'DashboardController',controllerAs:'vm'})
.when('/cards',{templateUrl:'src/app/modules/creditCard/views/cardList.html',controller:'CardListController',controllerAs:'vm'})
.when('/cards/:cardId',{templateUrl:'src/app/modules/creditCard/views/cardDetails.html',controller:'CardDetailsController',controllerAs:'vm'})
.when('/analytics',{templateUrl:'src/app/modules/analytics/views/analytics.html',controller:'AnalyticsController',controllerAs:'vm'})
.otherwise({redirectTo:'/dashboard'});
$httpProvider.interceptors.push('authInterceptor');
}])
.factory('authInterceptor',['$window','$q',function($window,$q){
return{
request:function(config){
var token=$window.sessionStorage.getItem('authToken');
if(token){
config.headers=config.headers||{};
config.headers.Authorization='Bearer '+token;
}
return config;
},
responseError:function(rejection){
if(rejection.status===401){
$window.location.href='#/login';
}
return $q.reject(rejection);
}
};
}])
.run(['$rootScope','AuthService',function($rootScope,AuthService){
$rootScope.$on('$routeChangeStart',function(event,next,current){
if(!AuthService.isAuthenticated()&&next.$$route&&next.$$route.originalPath!=='/login'){
event.preventDefault();
window.location.href='#/login';
}
});
}]);
})();