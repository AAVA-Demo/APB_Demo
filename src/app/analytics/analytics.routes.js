(function(){
'use strict';
angular.module('analytics.module').config(['$routeProvider',function($routeProvider){
$routeProvider.when('/analytics',{
templateUrl:'src/app/analytics/views/analytics-dashboard.html',
controller:'AnalyticsDashboardController',
controllerAs:'vm'
});
}]);
})();