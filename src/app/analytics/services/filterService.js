(function(){
'use strict';
angular.module('creditCardApp.analytics').service('filterService',[function(){
var self=this;self.applyFilter=function(data,filter){
var categoryData=data.categoryData;var trendData=data.trendData;if(filter.category){
categoryData=categoryData.filter(function(cat){
return cat.category===filter.category;});}
if(filter.startDate||filter.endDate){
var start=filter.startDate?new Date(filter.startDate):null;var end=filter.endDate?new Date(filter.endDate):null;trendData=trendData.filter(function(trend){
var parts=trend.month.split('-');var trendDate=new Date(parts[0],parts[1]-1,1);if(start&&trendDate<start)return false;if(end&&trendDate>end)return false;return true;});}
return{categoryData:categoryData,trendData:trendData};};}]);
})();