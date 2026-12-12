(function(){
'use strict';
angular.module('creditCardApp').service('DashboardIntegrationService',['$location','$rootScope',function($location,$rootScope){
var self=this;
self.navigateToDashboard=function(context){
if(context){
$rootScope.dashboardContext=context;
}
$location.path('/dashboard');
};
self.getContext=function(){
return $rootScope.dashboardContext;
};
self.clearContext=function(){
delete $rootScope.dashboardContext;
};
}]);
})();