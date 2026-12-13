(function(){
'use strict';
angular.module('analyticsModule').service('AnalyticsGatewayService',['DataAnalyticsService','$q',function(DataAnalyticsService,$q){
var self=this;
self.getAnalytics=function(period){
return DataAnalyticsService.fetchPrecomputedAnalytics(period||12);
};
}]);
})();