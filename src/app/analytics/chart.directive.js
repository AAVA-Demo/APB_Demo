(function(){
'use strict';
angular.module('spendingAnalytics').directive('chartDirective',function(){
return{restrict:'A',scope:{chartConfig:'='},link:function(scope,element,attrs){
var chartInstance=null;
scope.$watch('chartConfig',function(newConfig){
if(newConfig){
if(chartInstance){chartInstance.destroy();}
var ctx=element[0].getContext('2d');
chartInstance=new Chart(ctx,newConfig);}},true);
scope.$on('$destroy',function(){
if(chartInstance){chartInstance.destroy();}});}};
});
})();