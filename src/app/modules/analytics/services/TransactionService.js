(function(){
'use strict';
angular.module('analyticsModule').service('TransactionService',TransactionService);
TransactionService.$inject=['ApiGatewayService','$q'];
function TransactionService(ApiGatewayService,$q){
var cache={data:null,timestamp:null};
var TTL=300000;
this.getTransactions=function(dateRange){
var now=Date.now();
if(cache.data&&cache.timestamp&&(now-cache.timestamp)<TTL){
return $q.resolve(cache.data);}
var params={};
if(dateRange){
params.start=dateRange.startDate;
params.end=dateRange.endDate;}
return ApiGatewayService.get('/transactions',params).then(function(data){
cache.data=data;
cache.timestamp=now;
return data;}).catch(function(){
return mockTransactions();});};
function mockTransactions(){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var transactions=[];
for(var i=0;i<50;i++){
transactions.push({transactionId:'txn-'+i,cardId:''+(Math.floor(Math.random()*3)+1),amount:Math.floor(Math.random()*5000)+500,date:new Date(2024,0,Math.floor(Math.random()*30)+1),merchantName:'Merchant '+i,category:categories[Math.floor(Math.random()*categories.length)],description:'Purchase'});}
return transactions;}}
})();