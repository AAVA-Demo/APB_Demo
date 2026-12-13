(function(){
'use strict';
angular.module('analyticsModule').factory('DataAggregationFactory',DataAggregationFactory);
function DataAggregationFactory(){
return{aggregateByCategory:aggregateByCategory};
function aggregateByCategory(transactions){
var grouped={};
transactions.forEach(function(txn){
var cat=txn.category||'Miscellaneous';
if(!grouped[cat]){
grouped[cat]={category:cat,totalAmount:0,transactionCount:0,percentage:0};}
grouped[cat].totalAmount+=txn.amount;
grouped[cat].transactionCount++;});
var total=Object.keys(grouped).reduce(function(sum,key){return sum+grouped[key].totalAmount;},0);
var result=Object.keys(grouped).map(function(key){
var item=grouped[key];
item.percentage=total>0?(item.totalAmount/total)*100:0;
return item;});
return result.sort(function(a,b){return b.totalAmount-a.totalAmount;});}}
})();