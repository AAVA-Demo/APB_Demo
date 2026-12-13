(function(){
'use strict';
angular.module('spendingAnalytics').controller('AnalyticsController',['$scope','AnalyticsProcessingService',function($scope,AnalyticsProcessingService){
var vm=this;
vm.analyticsData=null;
vm.loading=true;
vm.error=null;
vm.chartType='category';
function init(){
loadAnalytics();
}
function loadAnalytics(){
AnalyticsProcessingService.getAnalyticsData().then(function(data){
vm.analyticsData=data;
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
console.error('Analytics error:',error);
});
}
vm.switchChart=function(type){
vm.chartType=type;
};
init();
}]);
})();