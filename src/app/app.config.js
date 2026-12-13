(function() {
'use strict';
angular.module('creditCardApp').config(['$stateProvider', '$urlRouterProvider', '$httpProvider', function($stateProvider, $urlRouterProvider, $httpProvider) {
$urlRouterProvider.otherwise('/dashboard');
$stateProvider
.state('dashboard', {
url: '/dashboard',
templateUrl: 'src/app/dashboard/views/dashboard.html',
controller: 'DashboardController',
controllerAs: 'vm'
})
.state('cards', {
url: '/cards',
templateUrl: 'src/app/cards/views/cardList.html',
controller: 'CardManagementController',
controllerAs: 'vm'
})
.state('cardDetails', {
url: '/cards/:cardId',
templateUrl: 'src/app/cards/views/cardDetails.html',
controller: 'CardDetailsController',
controllerAs: 'vm'
})
.state('analytics', {
url: '/analytics',
templateUrl: 'src/app/analytics/views/analytics.html',
controller: 'AnalyticsController',
controllerAs: 'vm'
});
$httpProvider.interceptors.push(['$q', '$injector', function($q, $injector) {
return {
request: function(config) {
var token = localStorage.getItem('authToken');
if(token) {
config.headers.Authorization = 'Bearer ' + token;
}
return config;
},
responseError: function(rejection) {
if(rejection.status === 401) {
var $state = $injector.get('$state');
$state.go('login');
}
return $q.reject(rejection);
}
};
}]);
}]);
})();