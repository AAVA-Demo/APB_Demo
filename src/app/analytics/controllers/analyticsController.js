(function(){
'use strict';
angular.module('creditCardApp.analytics').controller('analyticsController',['$scope','trendAnalysisService','filterService',function($scope,trendAnalysisService,filterService){
var vm=this;vm.categoryData=[];vm.trendData=[];vm.loading=true;vm.error=null;vm.filter={startDate:null,endDate:null,category:''};function loadAnalytics(){
vm.loading=true;vm.error=null;trendAnalysisService.getSpendingAnalytics().then(function(data){
vm.categoryData=data.categoryData;vm.trendData=data.trendData;vm.loading=false;},function(error){
vm.error='Failed to load analytics data. Please try again.';vm.loading=false;});}
vm.applyFilter=function(){
var filtered=filterService.applyFilter({categoryData:vm.categoryData,trendData:vm.trendData},vm.filter);vm.categoryData=filtered.categoryData;vm.trendData=filtered.trendData;};vm.clearFilter=function(){
vm.filter={startDate:null,endDate:null,category:''};loadAnalytics();};loadAnalytics();}]);
})();