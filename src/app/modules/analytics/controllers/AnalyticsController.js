(function(){
'use strict';
angular.module('analytics.module').controller('AnalyticsController',['$scope','AuthService','AnalyticsService',function($scope,AuthService,AnalyticsService){
const vm=this;
vm.analyticsData=null;
vm.loading=true;
vm.selectedView='trends';
const authResult=AuthService.isAuthenticated();
if(!authResult.authenticated){window.location.href='#/login';return;}
const userId=authResult.userId;
AnalyticsService.getSpendingData(userId,'12months').then(function(data){
vm.analyticsData=data;
vm.loading=false;
$scope.$apply();
}).catch(function(){
vm.loading=false;
$scope.$apply();
});
vm.switchView=function(view){
vm.selectedView=view;
};
}]);
})();