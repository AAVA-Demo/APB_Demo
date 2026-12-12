(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['$scope','analyticsService',function($scope,analyticsService){
var vm=this;
vm.categoryData=[];
vm.monthlyData=[];
vm.cardData=[];
vm.categoryLabels=[];
vm.categoryValues=[];
vm.monthlyLabels=[];
vm.monthlyValues=[];
vm.cardLabels=[];
vm.cardValues=[];
vm.loading=true;
vm.error=null;
function loadAnalytics(){
vm.loading=true;
vm.error=null;
analyticsService.fetchAnalytics().then(function(data){
vm.categoryData=data.categoryData;
vm.monthlyData=data.monthlyData;
vm.cardData=data.cardData;
vm.categoryLabels=vm.categoryData.map(function(d){return d.category;});
vm.categoryValues=vm.categoryData.map(function(d){return d.totalSpend;});
vm.monthlyLabels=vm.monthlyData.map(function(d){return d.month;});
vm.monthlyValues=vm.monthlyData.map(function(d){return d.totalSpend;});
vm.cardLabels=vm.cardData.map(function(d){return d.cardName;});
vm.cardValues=vm.cardData.map(function(d){return d.totalSpend;});
vm.loading=false;}).catch(function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;});}
loadAnalytics();
}]);
})();