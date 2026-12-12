(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsIntegrationService',['$location','$rootScope',function($location,$rootScope){
var self=this;
self.navigateToAnalytics=function(context){
if(context){
$rootScope.analyticsContext=context;
}
$location.path('/analytics');
};
self.getContext=function(){
return $rootScope.analyticsContext;
};
self.clearContext=function(){
delete $rootScope.analyticsContext;
};
}]);
})();