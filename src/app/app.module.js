(function() {
'use strict';
angular.module('creditCardApp', ['ngRoute', 'chart.js'])
.config(['$routeProvider', function($routeProvider) {
$routeProvider
.when('/dashboard', {
templateUrl: 'src/app/modules/dashboard/views/dashboard.html',
controller: 'DashboardController',
controllerAs: 'vm'
})
.when('/cards', {
templateUrl: 'src/app/modules/card-management/views/card-management.html',
controller: 'CardManagementController',
controllerAs: 'vm'
})
.when('/analytics', {
templateUrl: 'src/app/modules/analytics/views/analytics.html',
controller: 'AnalyticsController',
controllerAs: 'vm'
})
.otherwise({
redirectTo: '/dashboard'
});
}])
.config(['$httpProvider', function($httpProvider) {
$httpProvider.interceptors.push(['$q', '$window', function($q, $window) {
return {
request: function(config) {
var token = $window.sessionStorage.getItem('authToken');
if (token) {
config.headers.Authorization = 'Bearer ' + token;
}
return config;
},
responseError: function(rejection) {
if (rejection.status === 401) {
$window.location.href = '#/login';
}
return $q.reject(rejection);
}
};
}]);
}]);
})();