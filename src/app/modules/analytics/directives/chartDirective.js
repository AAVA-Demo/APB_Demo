(function(){
'use strict';
angular.module('analyticsModule').directive('analyticsChart',['$timeout',function($timeout){
return{restrict:'E',scope:{data:'=',type:'@',onDrillDown:'&'},link:function(scope,element,attrs){
var canvas=document.createElement('canvas');
element.append(canvas);
var chart=null;
scope.$watch('data',function(newData){
if(!newData){return;}
$timeout(function(){
if(chart){chart.destroy();}
var ctx=canvas.getContext('2d');
if(scope.type==='category'){
var labels=newData.categorySpends.map(function(c){return c.category;});
var values=newData.categorySpends.map(function(c){return c.totalAmount;});
chart=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:values,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true,onClick:function(evt,item){
if(item.length>0){
var idx=item[0]._index;
var category=labels[idx];
scope.$apply(function(){
scope.onDrillDown({category:category});});}}}});}else if(scope.type==='trend'){
var trendLabels=newData.monthlyTrends.map(function(m){return m.month;});
var trendValues=newData.monthlyTrends.map(function(m){return m.totalSpend;});
chart=new Chart(ctx,{type:'line',data:{labels:trendLabels,datasets:[{label:'Monthly Spend',data:trendValues,borderColor:'#36A2EB',fill:false}]},options:{responsive:true}});}},100);});}};}
]);
})();