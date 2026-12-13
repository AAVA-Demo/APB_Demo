(function(){
'use strict';
angular.module('creditCardApp')
.config(['$routeProvider',function($routeProvider){
$routeProvider.when('/analytics',{
templateUrl:'src/app/analytics/analytics.view.html',
controller:'AnalyticsController',
controllerAs:'vm'
});
}]);
})();