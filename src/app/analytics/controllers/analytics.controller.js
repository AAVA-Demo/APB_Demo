(function(){
'use strict';
angular.module('creditCardApp.analytics').controller('AnalyticsController',['$scope','AnalyticsService','AuthFactory',function($scope,AnalyticsService,AuthFactory){
var vm=this;
vm.monthlyTrends=[];
vm.categorySpend=[];
vm.loading=true;
vm.error=null;
function init(){
AuthFactory.validateAuth().then(function(authData){
vm.userId=authData.userId;
loadAnalytics();
},function(error){
vm.error='Authentication failed';
vm.loading=false;
});
}
function loadAnalytics(){
vm.loading=true;
AnalyticsService.loadAnalyticsData(vm.userId,12).then(function(data){
vm.monthlyTrends=data.monthlyTrends;
vm.categorySpend=data.categorySpend;
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
});
}
vm.refresh=function(){
loadAnalytics();
};
init();
}]);
})();